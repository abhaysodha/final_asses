import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { pool } from './db.js';
import { authenticate } from './auth.js';
import { fail, validateOrder } from './validation.js';

export const orders = Router();
orders.use(authenticate);

orders.post('/', async (req, res) => {
  const items = validateOrder(req.body);
  const client = await pool.connect();
  let order;
  let connectionError;
  try {
    await client.query('BEGIN');
    const { rows: products } = await client.query(
      'SELECT * FROM products WHERE id = ANY($1::text[]) ORDER BY id FOR UPDATE',
      [items.map(item => item.productId)],
    );
    let total = 0;
    const lines = [];
    for (const item of items) {
      const product = products.find(product => product.id === item.productId);
      if (!product) fail(404, `Product ${item.productId} not found.`);
      if (item.quantity > product.stock) fail(409, `Not enough stock for ${item.productId}.`);
      total += product.price_cents * item.quantity;
      lines.push({ productId: product.id, quantity: item.quantity, price: product.price_cents / 100 });
      await client.query('UPDATE products SET stock = stock - $1 WHERE id = $2', [item.quantity, product.id]);
    }
    const { rows } = await client.query(
      'INSERT INTO orders (id, user_id, items, total) VALUES ($1, $2, $3, $4) RETURNING id, items, total',
      [randomUUID(), req.userId, JSON.stringify(lines), total / 100],
    );
    await client.query('COMMIT');
    order = rows[0];
  } catch (error) {
    try {
      await client.query('ROLLBACK');
    } catch (rollbackError) {
      connectionError = rollbackError;
    }
    throw error;
  } finally {
    client.release(connectionError);
  }
  res.status(201).json({ ...order, total: Number(order.total) });
});

orders.get('/:id', async (req, res) => {
  const { rows } = await pool.query(
    'SELECT id, items, total FROM orders WHERE id = $1 AND user_id = $2',
    [req.params.id, req.userId],
  );
  if (!rows[0]) fail(404, 'Order not found.');
  res.json({ ...rows[0], total: Number(rows[0].total) });
});


