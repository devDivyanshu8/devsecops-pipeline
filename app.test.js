const test = require('node:test');
const assert = require('node:assert');
const { once } = require('node:events');
const app = require('./app');

test('health check returns ok', async () => {
  const server = app.listen(0);
  await once(server, 'listening');
  try {
    const res = await fetch(`http://localhost:${server.address().port}/health`);
    assert.strictEqual(res.status, 200);
    assert.deepStrictEqual(await res.json(), { status: 'ok' });
  } finally {
    server.close();
  }
});
