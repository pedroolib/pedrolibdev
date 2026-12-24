import assert from 'node:assert/strict';
import test from 'node:test';
import worker from '../worker/index.js';

const env = {
  ASSETS: { fetch: async () => new Response('0123456789', { headers: { ETag: '"a"' } }) },
};
const get = (headers) => worker.fetch(new Request('https://x.test/v.mp4', { headers }), env);

test('serves the requested part of a video', async () => {
  for (const [range, body, contentRange] of [
    ['bytes=0-1', '01', 'bytes 0-1/10'],
    ['bytes=7-', '789', 'bytes 7-9/10'],
    ['bytes=-2', '89', 'bytes 8-9/10'],
    ['bytes=8-99', '89', 'bytes 8-9/10'],
  ]) {
    const response = await get({ Range: range });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('Content-Range'), contentRange);
    assert.equal(await response.text(), body);
  }
});

test('rejects a range past the end of the video', async () => {
  const response = await get({ Range: 'bytes=10-' });
  assert.equal(response.status, 416);
  assert.equal(response.headers.get('Content-Range'), 'bytes */10');
});

test('serves the full video without a range or with an old If-Range', async () => {
  for (const headers of [{}, { Range: 'bytes=0-1', 'If-Range': '"old"' }]) {
    const response = await get(headers);
    assert.equal(response.status, 200);
    assert.equal(await response.text(), '0123456789');
  }
});
