import express from 'express';
import { pool } from './db.js';
import { orders } from './orders.js';

const app = express();
app.disable('x-powered-by');
app.use(express.json({ limit: '16kb' }));
app.use('/api/orders', orders);
app.use((req, res) => res.status(404).json({ error: 'Route not found.' }));
app.use((error, req, res, next) => {
  if (error.code === '22P02') return res.status(400).json({ error: 'Invalid order ID.' });
  const status = error.status >= 400 && error.status < 500 ? error.status : 500;
  if (status === 500) console.error(error.message);
  res.status(status).json({ error: status === 500 ? 'Server error. Please try again later.' : error.message });
});

try {
  await pool.query('SELECT 1');
  const port = Number(process.env.PORT || 3000);
  const server = app.listen(port, () => console.log(`Order API: http://localhost:${port}`));
  server.on('error', error => {
    console.error(error.message);
    process.exitCode = 1;
    pool.end();
  });
} catch (error) {
  console.error(error.message);
  await pool.end();
  process.exitCode = 1;
}
