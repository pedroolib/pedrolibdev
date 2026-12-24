// Workers static assets ignore the Range header, and Safari does not play a
// video without a 206 response. wrangler.jsonc sends only .mp4 requests here.
export default {
  async fetch(request, env) {
    const asset = await env.ASSETS.fetch(request);
    if (request.method !== 'GET' || asset.status !== 200) return asset;

    const headers = new Headers(asset.headers);
    headers.set('Accept-Ranges', 'bytes');
    const full = () => new Response(asset.body, { status: 200, headers });

    const match = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get('Range') ?? '');
    if (!match || (match[1] === '' && match[2] === '')) return full();
    const ifRange = request.headers.get('If-Range');
    if (ifRange && ifRange !== asset.headers.get('ETag')) return full();

    const file = await asset.arrayBuffer();
    const size = file.byteLength;
    // "bytes=-500" asks for the last 500 bytes.
    const start = match[1] === '' ? Math.max(size - Number(match[2]), 0) : Number(match[1]);
    const end = match[1] === '' || match[2] === '' ? size - 1 : Math.min(Number(match[2]), size - 1);
    headers.delete('Content-Length');
    if (start >= size || start > end) {
      headers.set('Content-Range', `bytes */${size}`);
      return new Response(null, { status: 416, headers });
    }
    headers.set('Content-Range', `bytes ${start}-${end}/${size}`);
    return new Response(file.slice(start, end + 1), { status: 206, headers });
  },
};
