import pg from 'pg';
import { databaseUrl } from '../config/env.js';

export const pool = new pg.Pool({ connectionString: databaseUrl });

// Without this handler, a dropped idle connection stops the process.
pool.on('error', (error) => console.error('Database connection error:', error.message));
