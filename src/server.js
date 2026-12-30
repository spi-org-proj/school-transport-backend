import { createApp } from './app.js';
import { port } from './config/env.js';
import { pool } from './db/pool.js';

createApp({ db: pool }).listen(port, (error) => {
  if (error) throw error;
  console.log(`API listening on http://localhost:${port}`);
});
