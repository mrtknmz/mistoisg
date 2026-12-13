"""Batched inference for the MLX Audio 0.6.7 VoxCPM2 reference path."""

import math
from pathlib import Path

import mlx.core as mx
import numpy as np
from mlx import nn


class VoxCPM2Batch:
    def __init__(self, model, reference: Path, diffusion_steps=8, guidance=2.2):
        self.model = model
        self.ref_tokens, ref_feats, ref_text_mask, ref_audio_mask = (
            model._make_ref_prefix(
                model._encode_wav(str(reference), padding_mode="right")
            )
        )
        reference_encoding = model.enc_to_lm_proj(
            model.feat_encoder(ref_feats[None].astype(mx.bfloat16))
        )[0]
        reference_token_embedding = model.base_lm.embed_tokens(self.ref_tokens)
        self.dtype = reference_token_embedding.dtype
        self.embedding_scale = (
            model.args.lm_config.scale_emb if model.args.lm_config.use_mup else 1.0
        )
        self.ref_embeddings = (
            ref_text_mask[:, None].astype(self.dtype)
            * reference_token_embedding
            * self.embedding_scale
            + ref_audio_mask[:, None].astype(self.dtype) * reference_encoding
        )
        self.ref_audio_mask = ref_audio_mask.astype(self.dtype)
        self.ref_features = (
            ref_audio_mask[:, None].astype(self.dtype) * reference_encoding
        )
        mx.eval(self.ref_embeddings, self.ref_audio_mask, self.ref_features)
        times = mx.linspace(1, 0, diffusion_steps + 1)
        times = (times + mx.cos(math.pi * times / 2) - 1 + times).astype(self.dtype)
        mx.eval(times)
        self.diffuse = mx.compile(
            lambda x, mu, cond: model.feat_decoder.solve_euler(
                x, times, mu, cond, cfg_value=guidance
            )
        )

    def generate(self, texts, styles, seeds, max_tokens):
        model = self.model
        dtype = self.dtype
        text_tokens = [
            mx.array(
                model._tokenize(f"({style}){text}") + [model.audio_start_token],
                dtype=mx.int32,
            )
            for text, style in zip(texts, styles)
        ]
        whole_length = self.ref_embeddings.shape[0] + max(
            row.size for row in text_tokens
        )
        hidden = self.ref_embeddings.shape[-1]
        padding = [
            whole_length - self.ref_embeddings.shape[0] - row.size
            for row in text_tokens
        ]
        input_embeddings = mx.stack(
            [
                mx.concatenate(
                    [
                        mx.zeros((pad, hidden), dtype=dtype),
                        self.ref_embeddings,
                        model.base_lm.embed_tokens(tokens) * self.embedding_scale,
                    ]
                )
                for pad, tokens in zip(padding, text_tokens)
            ]
        )
        audio_positions = mx.stack(
            [
                mx.concatenate(
                    [
                        mx.zeros(pad, dtype=dtype),
                        self.ref_audio_mask,
                        mx.zeros(tokens.size, dtype=dtype),
                    ]
                )
                for pad, tokens in zip(padding, text_tokens)
            ]
        )
        feature_embeddings = mx.stack(
            [
                mx.concatenate(
                    [
                        mx.zeros((pad, hidden), dtype=dtype),
                        self.ref_features,
                        mx.zeros((tokens.size, hidden), dtype=dtype),
                    ]
                )
                for pad, tokens in zip(padding, text_tokens)
            ]
        )
        # Common real-token positions are right aligned. Pad keys are excluded from every attention step.
        padding = mx.array(padding)
        prefix_mask = mx.where(
            mx.arange(whole_length)[None, :] < padding[:, None], -1e4, 0
        )
        key_mask = mx.concatenate(
            [prefix_mask, mx.zeros((len(texts), max_tokens), dtype=dtype)], axis=1
        ).astype(dtype)
        causal = mx.where(
            mx.arange(whole_length)[None, :] > mx.arange(whole_length)[:, None],
            -1e4,
            0,
        ).astype(dtype)
        prefill_mask = (
            key_mask[:, :whole_length][:, None, None, :] + causal[None, None, :, :]
        ).astype(dtype)
        base, base_cache = model.base_lm(input_embeddings, mask=prefill_mask)
        base = model.fsq_layer(base) * audio_positions[:, :, None] + base * (
            1 - audio_positions[:, :, None]
        )
        residual, res_cache = model.residual_lm(
            model.fusion_concat_proj(
                mx.concatenate([base, feature_embeddings], axis=-1)
            ),
            mask=prefill_mask,
        )
        base_hidden, residual_hidden = base[:, -1], residual[:, -1]
        previous_patch = mx.zeros(
            (len(texts), model.patch_size, model.feat_dim), dtype=dtype
        )
        # Generate independent Gaussian streams in advance. Retrying a single utterance preserves its seed.
        noise = mx.stack(
            [
                mx.random.normal(
                    (max_tokens, model.feat_dim, model.patch_size),
                    key=mx.random.key(seed),
                ).astype(dtype)
                for seed in seeds
            ],
            axis=1,
        )
        mx.eval(base_hidden, residual_hidden, base_cache, res_cache, noise)
        stop_at = [None] * len(texts)
        patches = []
        checks = 8
        pending_stops = []
        for index in range(max_tokens):
            predicted = self.diffuse(
                noise[index],
                mx.concatenate(
                    [
                        model.lm_to_dit_proj(base_hidden),
                        model.res_to_dit_proj(residual_hidden),
                    ],
                    axis=-1,
                ),
                previous_patch.transpose(0, 2, 1),
            ).transpose(0, 2, 1)
            patches.append(predicted)
            pending_stops.append(
                mx.argmax(
                    model.stop_head(nn.silu(model.stop_proj(base_hidden))), axis=-1
                )
            )
            next_embed = model.enc_to_lm_proj(
                model.feat_encoder(predicted[:, None].astype(dtype))
            )
            mask = key_mask[:, : whole_length + index + 1][:, None, None, :]
            new_base, base_cache = model.base_lm(
                next_embed, cache=base_cache, mask=mask
            )
            base_hidden = model.fsq_layer(new_base[:, -1])
            current_residual = model.fusion_concat_proj(
                mx.concatenate([base_hidden[:, None], next_embed], axis=-1)
            )
            new_residual, res_cache = model.residual_lm(
                current_residual, cache=res_cache, mask=mask
            )
            residual_hidden = new_residual[:, -1]
            previous_patch = predicted
            mx.eval(base_hidden, residual_hidden, base_cache, res_cache, previous_patch)
            if len(pending_stops) == checks or index == max_tokens - 1:
                for offset, flags in enumerate(np.array(mx.stack(pending_stops))):
                    relative_step = index - len(pending_stops) + offset + 1
                    if relative_step <= 2:
                        continue
                    for row, flag in enumerate(flags):
                        if stop_at[row] is None and flag == 1:
                            stop_at[row] = relative_step + 1
                pending_stops.clear()
                if all(n is not None for n in stop_at):
                    break
        if not all(n is not None for n in stop_at):
            print(
                f"Warning: {sum(n is None for n in stop_at)} sample(s) reached the generation limit",
                flush=True,
            )
        stacked = mx.stack(patches, axis=1)
        return [
            np.array(
                model.audio_vae.decode(
                    stacked[i : i + 1, :count].reshape(1, -1, model.feat_dim)
                )
            ).flatten()
            for i, count in enumerate(stop_at)
        ]
