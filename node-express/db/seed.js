import { readFile } from 'node:fs/promises';
import { pool } from '../src/db.js';

try {
  await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
  console.log('Tables and sample products are ready.');
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  await pool.end();
}
