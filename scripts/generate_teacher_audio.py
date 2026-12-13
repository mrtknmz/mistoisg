#!/usr/bin/env python3
# /// script
# requires-python = ">=3.12"
# dependencies = ["mlx-audio==0.6.7", "mlx-whisper==0.4.3"]
# ///
"""Render Turkish teacher audio with local MLX models and FFmpeg."""

import argparse
import hashlib
import json
import re
import subprocess
import tempfile
import time
from dataclasses import asdict
from pathlib import Path

from generate_lesson_audio import (
    OUT_DIR,
    narration_blocks,
    narration_hash,
    parse_all_topics,
    parse_summary_topics,
)
from teacher_narration import (
    VOICE_ID,
    VOICE_SHA256,
    align_passage,
    numeric_review,
    passages_for_lesson,
    speech_fingerprint,
    spoken_lesson,
    terminology_review,
)

SCRIPTS = Path(__file__).resolve().parent
REFERENCE = SCRIPTS / "teacher_voice" / "04-erkek-sohbet.mp3"
MODEL = "mlx-community/VoxCPM2-8bit"
MODEL_REVISION = "d52725898a0675703f7f9ddc5a4d1a3cdbb99032"
ASR_REVISION = "a4aaeec0636e6fef84abdcbe3544cb2bf7e9f6fb"
FALLBACK_ASR_REVISION = "45f3915923c7a79a5a5b5a7d909d39aeb0e5630e"
RATE = 48000
MEDIA_REVISION = "35"
REVIEW_REVISION = 14


def sha256(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def write_json(path, payload):
    staging = path.with_suffix(path.suffix + ".tmp")
    staging.write_text(
        json.dumps(payload, ensure_ascii=False, separators=(",", ":")), encoding="utf-8"
    )
    staging.replace(path)


def part_audio(directory, part):
    return directory / f"{part.id}.wav"


def render_stamp(directory, part):
    return directory / f"{part.id}.render.json"


def review_stamp(directory, part):
    return directory / f"{part.id}.review.json"


def verify_reference():
    if sha256(REFERENCE) != VOICE_SHA256:
        raise ValueError("The selected 04 reference audio has changed.")


def clause_segments(text):
    phrases = []
    pending = ""
    for clause in re.split(r"(?<=[,.;?!])\s+", text):
        pending = " ".join(word for word in (pending, clause) if word)
        if len(pending.split()) >= 8:
            phrases.append(pending)
            pending = ""
    if pending:
        if phrases:
            phrases[-1] += " " + pending
        else:
            phrases.append(pending)
    return phrases


def synthesize_clauses(runtime, group, seeds, batch_size):
    import numpy as np

    phrases = [clause_segments(part.text) for part in group]
    requests = [
        (i, text, (seed + j) % (1 << 32))
        for i, (items, seed) in enumerate(zip(phrases, seeds))
        for j, text in enumerate(items)
    ]
    results = [[] for _ in group]
    pause = np.zeros(RATE * 80 // 1000, dtype=np.float32)
    for offset in range(0, len(requests), batch_size):
        batch = requests[offset : offset + batch_size]
        clips = runtime.generate(
            [text for _, text, _ in batch],
            [group[index].style for index, _, _ in batch],
            [seed for _, _, seed in batch],
            min(1650, max(400, max(len(text.split()) for _, text, _ in batch) * 17)),
        )
        for (index, _, _), clip in zip(batch, clips):
            results[index].extend([clip, pause])
    return [np.concatenate(items[:-1]) for items in results], phrases


def render(
    parts, directory, model_path, batch_size, steps, guidance, retry, split_clauses
):
    from mlx_audio.audio_io import write
    from mlx_audio.tts.utils import load_model
    from voxcpm2_batch import VoxCPM2Batch

    verify_reference()
    import mlx.core as mx
    import numpy as np

    render_directory = directory / "chunks"
    retry_set = None if retry is None else set(retry)
    if retry_set is not None:
        unknown = retry_set.difference(part.id for part in parts)
        if unknown:
            raise ValueError(
                f"Unknown passages requested for retry: {', '.join(sorted(unknown))}"
            )
    pending = []
    for part in parts:
        stamp = render_stamp(render_directory, part)
        if retry_set is None:
            if (
                stamp.exists()
                and part_audio(render_directory, part).exists()
                and read_json(stamp).get("fingerprint") == part.fingerprint
            ):
                continue
        elif part.id not in retry_set:
            continue
        pending.append(part)

    if not pending:
        if retry_set is None:
            print(f"Render assets ready: {len(parts)} / {len(parts)}", flush=True)
        else:
            print("No passages selected for retry.", flush=True)
        return

    model = load_model(model_path)
    runtime = VoxCPM2Batch(model, REFERENCE, steps, guidance)
    sequence = []
    for offset in range(0, len(pending), batch_size * 5):
        # Similar lengths minimize idle rows without deferring early courses until the end.
        sequence.extend(
            sorted(
                pending[offset : offset + batch_size * 5],
                key=lambda part: len(part.text),
            )
        )
    total_duration = 0
    started = time.monotonic()
    for offset in range(0, len(sequence), batch_size):
        group = sequence[offset : offset + batch_size]
        seeds = []
        attempts = []
        for part in group:
            stamp_path = render_stamp(render_directory, part)
            attempt = read_json(stamp_path)["attempt"] + 1 if stamp_path.exists() else 1
            attempts.append(attempt)
            seeds.append(
                int(
                    hashlib.sha256(
                        f"{part.fingerprint}-{attempt}".encode()
                    ).hexdigest()[:8],
                    16,
                )
            )
        max_tokens = min(
            1650, max(400, max(len(part.text.split()) for part in group) * 17)
        )
        if split_clauses:
            waves, phrases = synthesize_clauses(runtime, group, seeds, batch_size)
        else:
            phrases = [[part.text] for part in group]
            waves = runtime.generate(
                [part.text for part in group],
                [part.style for part in group],
                seeds,
                max_tokens,
            )
        for part, wav, seed, attempt, segments in zip(
            group, waves, seeds, attempts, phrases
        ):
            peak = float(np.max(np.abs(wav)))
            if not np.isfinite(wav).all() or len(wav) < RATE or peak < 0.01:
                raise ValueError(f"{part.id}: invalid synthesized waveform")
            if peak > 0.96:
                wav = wav * (0.96 / peak)
            path = part_audio(render_directory, part)
            staging = path.with_suffix(".tmp.wav")
            write(staging, wav, RATE)
            staging.replace(path)
            write_json(
                render_stamp(render_directory, part),
                {
                    "fingerprint": part.fingerprint,
                    "audioSha256": sha256(path),
                    "seed": seed,
                    "attempt": attempt,
                    "samples": len(wav),
                    "diffusionSteps": steps,
                    "guidance": guidance,
                    "inputSegments": segments,
                    "modelRevision": MODEL_REVISION,
                },
            )
            total_duration += len(wav) / RATE
        completed = offset + len(group)
        elapsed = time.monotonic() - started
        print(
            f"Render {completed}/{len(sequence)} | {total_duration / 60:.1f} audio min "
            f"| {total_duration / elapsed:.2f}x real time | dispatch {group[0].topic_id}",
            flush=True,
        )
        mx.clear_cache()


def recognize(asr_path, audio):
    from mlx_whisper import transcribe

    result = transcribe(
        str(audio),
        path_or_hf_repo=str(asr_path),
        language="tr",
        word_timestamps=True,
        temperature=0.0,
        condition_on_previous_text=False,
        verbose=None,
    )
    return result["text"].strip(), [
        word for segment in result["segments"] for word in segment.get("words", [])
    ]


def assess_alignment(display, spoken, words, duration, minimum_agreement):
    try:
        timings, match = align_passage(spoken, words, duration)
    except ValueError as error:
        return [], {"error": str(error)}, False
    reductions = {"ve", "ile", "bir", "da", "de", "ise"}
    substantial = any(
        spoken[index].rstrip(".,?!").lower() not in reductions
        for index in match["missingDisplayTokens"]
    )
    numbers = numeric_review(display, spoken, match)
    terms = terminology_review(display, spoken, match)
    match["uncertainNumericTokens"] = numbers
    match["uncertainTermTokens"] = terms
    accepted = (
        match["characterAgreement"] >= minimum_agreement
        and not substantial
        and not numbers
        and not terms
    )
    return timings, match, accepted


def review(parts, directory, lessons, asr_path, watch, fallback_asr_path):
    chunk_dir = directory / "chunks"
    processed = {}
    display = {
        topic_id: [
            word for block in narration_blocks(lesson[0]) for word in block.split()
        ]
        for topic_id, lesson in lessons.items()
    }
    print(f"Reviewing {len(parts)} planned passages.", flush=True)
    while True:
        new = 0
        for part in parts:
            rendered = render_stamp(chunk_dir, part)
            audio = part_audio(chunk_dir, part)
            stamp = review_stamp(chunk_dir, part)
            if not (rendered.exists() and audio.exists()):
                continue
            info = read_json(rendered)
            if info["fingerprint"] != part.fingerprint:
                continue
            signature = info["audioSha256"]
            if processed.get(part.id) == signature:
                continue
            prior = read_json(stamp) if stamp.exists() else None
            if (
                prior
                and prior.get("audioSha256") == signature
                and prior.get("reviewRevision") == REVIEW_REVISION
                and (
                    prior["accepted"]
                    or not fallback_asr_path
                    or prior.get("fallbackChecked")
                )
            ):
                processed[part.id] = signature
                continue
            if sha256(audio) != signature:
                continue
            recognizer = ASR_REVISION
            if (
                prior
                and prior.get("audioSha256") == signature
                and "recognizedWords" in prior
            ):
                transcript, words = prior["transcript"], prior["recognizedWords"]
                recognizer = prior.get("recognizerRevision", ASR_REVISION)
            else:
                transcript, words = recognize(asr_path, audio)
            duration = round(1000 * info["samples"] / RATE)
            tokens = lessons[part.topic_id][1][part.start : part.stop]
            display_words = display[part.topic_id][part.start : part.stop]
            timings, match, accepted = assess_alignment(
                display_words, tokens, words, duration, 0.966
            )
            fallback_checked = False
            if (
                fallback_asr_path
                and not accepted
            ):
                second_transcript, second_words = recognize(fallback_asr_path, audio)
                second_timings, second_match, second_accepted = assess_alignment(
                    display_words, tokens, second_words, duration, 0.986
                )
                fallback_checked = True
                if second_accepted:
                    transcript, words = second_transcript, second_words
                    timings, match, accepted = second_timings, second_match, True
                    recognizer = FALLBACK_ASR_REVISION
            write_json(
                stamp,
                {
                    "fingerprint": part.fingerprint,
                    "audioSha256": signature,
                    "transcript": transcript,
                    "reviewRevision": REVIEW_REVISION,
                    "recognizerRevision": recognizer,
                    "fallbackChecked": fallback_checked,
                    "timings": timings,
                    "match": match,
                    "accepted": accepted,
                    "recognizedWords": [
                        {
                            "word": word["word"],
                            "start": float(word["start"]),
                            "end": float(word["end"]),
                        }
                        for word in words
                    ],
                },
            )
            if not accepted:
                print(
                    f"Review needed {part.id}: {match.get('characterAgreement', 0):.3f}",
                    flush=True,
                )
            processed[part.id] = signature
            new += 1
            if len(processed) % 25 == 0:
                print(f"Reviewed {len(processed)}/{len(parts)}", flush=True)
        if not watch or len(processed) == len(parts):
            break
        if new == 0:
            time.sleep(4)
    print(f"Reviewed {len(processed)}/{len(parts)}", flush=True)


def unreviewed(parts, directory):
    chunk_dir = directory / "chunks"
    missing = []
    for part in parts:
        rendered = render_stamp(chunk_dir, part)
        stamp = review_stamp(chunk_dir, part)
        if not (rendered.exists() and stamp.exists()):
            missing.append(part.id)
            continue
        result = read_json(stamp)
        if (
            result["fingerprint"] != part.fingerprint
            or result["audioSha256"] != read_json(rendered)["audioSha256"]
            or result.get("reviewRevision") != REVIEW_REVISION
            or not result["accepted"]
        ):
            missing.append(part.id)
    return missing


def assemble(lessons, directory, output):
    import numpy as np
    from mlx_audio.audio_io import read, write

    output.mkdir(parents=True, exist_ok=True)
    chunk_dir = directory / "chunks"
    for topic, tokens, parts in lessons.values():
        remaining = unreviewed(parts, directory)
        if remaining:
            raise ValueError(f"Passages requiring review: {', '.join(remaining)}")
        wave = []
        voiced_levels = []
        offset = 0
        timings = []
        recognizers = set()
        for part_number, part in enumerate(parts):
            path = part_audio(chunk_dir, part)
            review_data = read_json(review_stamp(chunk_dir, part))
            recognizers.add(review_data.get("recognizerRevision", ASR_REVISION))
            if sha256(path) != review_data["audioSha256"]:
                raise ValueError(f"{part.id}: audio changed after review")
            audio, fs = read(path, dtype="float32")
            if fs != RATE or audio.ndim != 1:
                raise ValueError(f"{part.id}: incorrect sample rate or channel count")
            edge = review_data["timings"]
            # Only shorten quiet margins outside the recognized words. Retain low
            # final consonants and inhalations even when ASR stops before the sound.
            audible = np.flatnonzero(np.abs(audio) > 0.001)
            if not audible.size:
                raise ValueError(f"{part.id}: silent passage")
            first_sound = min(int(audible[0]), edge[0][0] * RATE // 1000)
            last_sound = max(int(audible[-1]) + 1, edge[-1][1] * RATE // 1000)
            head = max(0, first_sound - RATE * 75 // 1000)
            tail = min(len(audio), last_sound + RATE * 115 // 1000)
            processed = audio[head:tail].copy()
            fade = min(RATE // 100, len(processed) // 4)
            if fade:
                cap = np.linspace(0, 1, fade, dtype=np.float32)
                processed[:fade] *= cap
                processed[-fade:] *= cap[::-1]
            # Correct small recording-level jumps between passages without
            # changing the relative strength of the words within a passage.
            window = RATE * 30 // 1000
            frames = processed[: len(processed) // window * window].reshape(-1, window)
            rms = np.sqrt(np.mean(np.square(frames), axis=1))
            voiced = rms[rms > 0.008]
            if not voiced.size:
                raise ValueError(f"{part.id}: no measurable speech")
            voiced_levels.append((processed, float(np.percentile(voiced, 70))))
            if part_number:
                # Count quiet audio already present on both sides of this join.
                gap = max(0, parts[part_number - 1].pause_ms * RATE // 1000 - trailing_quiet - (first_sound - head))
                wave.append(np.zeros(gap, dtype=np.float32))
                offset += gap
            offset_ms = round(1000 * (offset - head) / RATE)
            timings.extend([start + offset_ms, stop + offset_ms] for start, stop in edge)
            wave.append(processed)
            offset += len(processed)
            trailing_quiet = max(0, tail - last_sound)

        level = np.median([rms for _, rms in voiced_levels])
        for passage, rms in voiced_levels:
            gain_db = float(np.clip(20 * np.log10(level / rms), -2.5, 2.5))
            passage *= min(10 ** (gain_db / 20), 0.98 / np.max(np.abs(passage)))
        pcm = np.concatenate(wave)
        payload = {
            "topicId": topic["id"],
            "voiceId": VOICE_ID,
            "voiceRefSha256": VOICE_SHA256,
            "modelId": MODEL,
            "modelRevision": MODEL_REVISION,
            "recognizerRevision": ASR_REVISION,
            "revision": MEDIA_REVISION,
            "reviewRevision": REVIEW_REVISION,
            "wordCount": len(tokens),
            "durationMs": round(1000 * len(pcm) / RATE),
            "textSha256": narration_hash(narration_blocks(topic)),
            "speechSha256": speech_fingerprint(parts),
            "timings": timings,
        }
        if FALLBACK_ASR_REVISION in recognizers:
            payload["fallbackRecognizerRevision"] = FALLBACK_ASR_REVISION
        with tempfile.TemporaryDirectory(dir=output) as scratch:
            scratch = Path(scratch)
            wav, mp3 = scratch / "lesson.wav", scratch / f"{topic['id']}.mp3"
            write(wav, pcm, RATE)
            subprocess.run(
                [
                    "ffmpeg",
                    "-nostdin",
                    "-v",
                    "error",
                    "-i",
                    str(wav),
                    "-c:a",
                    "libmp3lame",
                    "-q:a",
                    "4",
                    "-af",
                    "loudnorm=I=-19:TP=-2.6:LRA=12",
                    "-ar",
                    str(RATE),
                    str(mp3),
                ],
                check=True,
            )
            payload["audioSha256"] = sha256(mp3)
            write_json(scratch / f"{topic['id']}.json", payload)
            verify_lesson(topic, tokens, parts, scratch)
            mp3.replace(output / mp3.name)
            (scratch / f"{topic['id']}.json").replace(output / f"{topic['id']}.json")
        print(
            f"Assembled {topic['id']}: {len(tokens)} display tokens, {payload['durationMs'] / 1000:.1f}s",
            flush=True,
        )


def verify_lesson(topic, tokens, parts, output):
    topic_id = topic["id"]
    path = output / f"{topic_id}.mp3"
    data = read_json(output / f"{topic_id}.json")
    stop = 0
    if (
        data["topicId"] != topic_id
        or data["revision"] != MEDIA_REVISION
        or data["reviewRevision"] != REVIEW_REVISION
        or data["voiceId"] != VOICE_ID
        or data["voiceRefSha256"] != VOICE_SHA256
        or data["modelId"] != MODEL
        or data["modelRevision"] != MODEL_REVISION
        or data["recognizerRevision"] != ASR_REVISION
        or data.get("fallbackRecognizerRevision", FALLBACK_ASR_REVISION)
        != FALLBACK_ASR_REVISION
        or data["wordCount"] != len(tokens)
        or len(data["timings"]) != len(tokens)
        or data["textSha256"] != narration_hash(narration_blocks(topic))
        or data["speechSha256"] != speech_fingerprint(parts)
        or not isinstance(data["durationMs"], int)
        or data["durationMs"] <= 0
        or data["audioSha256"] != sha256(path)
    ):
        raise ValueError(f"{topic_id}: speech, audio, or lesson text does not match")
    for start, end in data["timings"]:
        if not (
            isinstance(start, int)
            and isinstance(end, int)
            and stop <= start <= end <= data["durationMs"]
        ):
            raise ValueError(f"{topic_id}: word timings are not monotonic")
        stop = end


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument(
        "action",
        choices=("plan", "render", "review", "remaining", "assemble", "verify"),
    )
    p.add_argument("--work-dir", type=Path)
    p.add_argument("--output-dir", type=Path)
    p.add_argument("--collection", choices=("lessons", "summaries"), default="lessons")
    p.add_argument("--model-path", type=Path)
    p.add_argument("--asr-path", type=Path)
    p.add_argument("--fallback-asr-path", type=Path)
    p.add_argument("--topic", action="append", default=[])
    p.add_argument(
        "--retry", type=Path, help="Text file with passage IDs to regenerate."
    )
    p.add_argument("--batch-size", type=int, default=12)
    p.add_argument("--steps", type=int, default=8)
    p.add_argument("--guidance", type=float, default=2.2)
    p.add_argument(
        "--split-clauses",
        action="store_true",
        help="Render shorter phrases on a retry.",
    )
    p.add_argument("--watch", action="store_true")
    args = p.parse_args()
    if args.action != "verify" and args.work_dir is None:
        p.error("--work-dir is required")
    if args.action == "render" and args.model_path is None:
        p.error("--model-path is required")
    if args.batch_size < 1 or args.steps < 1:
        p.error("--batch-size and --steps must be positive")
    if not 0.0 < args.guidance < float("inf"):
        p.error("--guidance must be finite and positive")
    if args.action == "review" and args.asr_path is None:
        p.error("--asr-path is required")
    if args.fallback_asr_path and args.fallback_asr_path.name != FALLBACK_ASR_REVISION:
        p.error(
            "--fallback-asr-path must point to the supported Whisper small snapshot"
        )
    if args.output_dir is None:
        args.output_dir = OUT_DIR.parent / args.collection
    lessons = {}
    for topic in (parse_summary_topics() if args.collection == "summaries" else parse_all_topics()):
        if args.topic and topic["id"] not in args.topic:
            continue
        tokens, boundaries = spoken_lesson(topic)
        lessons[topic["id"]] = (
            topic,
            tokens,
            passages_for_lesson(topic, tokens, boundaries),
        )
    if not lessons:
        p.error("No matching lessons")
    parts = [part for _, _, items in lessons.values() for part in items]

    if args.action == "verify":
        for topic, tokens, parts in lessons.values():
            verify_lesson(topic, tokens, parts, args.output_dir)
        print(
            f"Verified the teacher audio, lesson text, and word timing for {len(lessons)} lessons."
        )
        return
    args.work_dir.mkdir(parents=True, exist_ok=True)
    (args.work_dir / "chunks").mkdir(exist_ok=True)
    if args.action == "plan":
        write_json(args.work_dir / "plan.json", [asdict(part) for part in parts])
        print(f"Planned {len(lessons)} lessons and {len(parts)} spoken passages.")
    elif args.action == "render":
        retries = args.retry.read_text().split() if args.retry else None
        render(
            parts,
            args.work_dir,
            args.model_path,
            args.batch_size,
            args.steps,
            args.guidance,
            retries,
            args.split_clauses,
        )
    elif args.action == "review":
        review(
            parts,
            args.work_dir,
            lessons,
            args.asr_path,
            args.watch,
            args.fallback_asr_path,
        )
    elif args.action == "remaining":
        print("\n".join(unreviewed(parts, args.work_dir)))
    elif args.action == "assemble":
        assemble(lessons, args.work_dir, args.output_dir)


if __name__ == "__main__":
    main()
