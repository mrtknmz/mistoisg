function mediaResponse(object, requestMethod, slice) {
  if (!object) return new Response(null, { status: 404 });
  const headers = new Headers();
  object.writeHttpMetadata(headers);
  headers.set('Content-Type', 'audio/mpeg');
  headers.set('Cache-Control', 'public, max-age=31536000, immutable');
  headers.set('Accept-Ranges', 'bytes');
  headers.set('ETag', object.httpEtag);
  headers.set('Content-Length', String(slice?.length ?? object.size));
  if (slice) headers.set('Content-Range', `bytes ${slice.offset}-${slice.offset + slice.length - 1}/${object.size}`);
  return new Response(requestMethod === 'HEAD' ? null : object.body, { status: slice ? 206 : 200, headers });
}

function byteRange(header, size) {
  const match = /^bytes=(\d*)-(\d*)$/i.exec(header.trim());
  if (!match || (!match[1] && !match[2])) return null;
  const from = match[1] === '' ? null : Number(match[1]);
  const to = match[2] === '' ? null : Number(match[2]);
  if ((from !== null && !Number.isSafeInteger(from)) || (to !== null && !Number.isSafeInteger(to))) return null;
  if (from === null) {
    if (to < 1 || size === 0) return null;
    const length = Math.min(to, size);
    return { offset: size - length, length };
  }
  if (from >= size || (to !== null && to < from)) return null;
  const end = Math.min(to ?? size - 1, size - 1);
  return { offset: from, length: end - from + 1 };
}

export default {
  async fetch(request, env) {
    const { pathname } = new URL(request.url);
    if (!/^\/v[1-9]\d*\/(lessons|summaries)\/[A-Za-z0-9-]+\.mp3$/.test(pathname)) {
      return new Response(null, { status: 404 });
    }
    if (request.method !== 'GET' && request.method !== 'HEAD') {
      return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
    }
    const key = pathname.slice(1);
    const rangeHeader = request.headers.get('Range');
    if (request.method === 'GET' && !rangeHeader) return mediaResponse(await env.AUDIO.get(key), 'GET');
    const metadata = await env.AUDIO.head(key);
    if (!metadata || request.method === 'HEAD') return mediaResponse(metadata, 'HEAD');
    const ifRange = request.headers.get('If-Range');
    if (ifRange && ifRange !== metadata.httpEtag) return mediaResponse(await env.AUDIO.get(key), 'GET');
    const slice = byteRange(rangeHeader, metadata.size);
    if (!slice) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${metadata.size}` } });
    return mediaResponse(await env.AUDIO.get(key, { range: slice }), 'GET', slice);
  },
};
