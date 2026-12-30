import { readdir, readFile } from 'node:fs/promises';
import { pool } from './pool.js';

const dir = new URL('../../migrations/', import.meta.url);

async function migrate() {
  const client = await pool.connect();
  try {
    await client.query(
      'CREATE TABLE IF NOT EXISTS schema_migrations (name text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())',
    );
    const applied = await client.query('SELECT name FROM schema_migrations');
    const done = new Set(applied.rows.map((row) => row.name));
    const files = (await readdir(dir)).filter((file) => file.endsWith('.sql')).sort();

    for (const file of files.filter((name) => !done.has(name))) {
      await client.query('BEGIN');
      try {
        await client.query(await readFile(new URL(file, dir), 'utf8'));
        await client.query('INSERT INTO schema_migrations (name) VALUES ($1)', [file]);
        await client.query('COMMIT');
        console.log(`Applied ${file}`);
      } catch (error) {
        await client.query('ROLLBACK');
        throw error;
      }
    }
  } finally {
    client.release();
    await pool.end();
  }
}

await migrate();
