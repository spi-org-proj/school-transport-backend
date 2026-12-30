import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createApp } from '../src/app.js';

async function getHealth(db) {
  const server = createApp({ db }).listen(0);
  try {
    const response = await fetch(`http://localhost:${server.address().port}/health`);
    return response.status;
  } finally {
    server.close();
  }
}

test('health is 200 when the database answers', async () => {
  assert.equal(await getHealth({ query: async () => {} }), 200);
});

test('health is 503 when the database fails', async () => {
  const db = {
    query: async () => {
      throw new Error('down');
    },
  };
  assert.equal(await getHealth(db), 503);
});
