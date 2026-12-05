// Runs in front of the static site only for /audio/* and /video/* (see run_worker_first in
// wrangler.jsonc); every other path is served straight from dist/.
//
// Static assets answer a range request ("Range: bytes=1000-") with the whole
// file. Browsers need the requested part (206 Partial Content) to jump ahead
// in a track, and Safari on iPhone needs it to play audio or video at all, so this cuts
// the requested bytes out of the file.
export default {
  async fetch(request, env) {
    const res = await env.ASSETS.fetch(request);
    if (res.status !== 200) return res; // 304, 404, or already a 206

    const headers = new Headers(res.headers);
    headers.set('Accept-Ranges', 'bytes');
    const range = /^bytes=(\d*)-(\d*)$/.exec((request.headers.get('Range') ?? '').trim());
    if (!range || (range[1] === '' && range[2] === '')) {
      return new Response(res.body, { status: 200, headers });
    }

    const body = await res.arrayBuffer();
    const size = body.byteLength;
    let start, end;
    if (range[1] === '') {
      // "bytes=-500": the last 500 bytes
      start = Math.max(0, size - Number(range[2]));
      end = size - 1;
    } else {
      start = Number(range[1]);
      end = range[2] === '' ? size - 1 : Math.min(Number(range[2]), size - 1);
    }
    if (start >= size || start > end) {
      headers.set('Content-Range', `bytes */${size}`);
      headers.delete('Content-Length');
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    headers.set('Content-Length', String(end - start + 1));
    return new Response(request.method === 'HEAD' ? null : body.slice(start, end + 1), { status: 206, headers });
  },
};
