import { calculateCart } from './calculateCart.js';

const items = [
  { productId: 'P1', price: 1200, quantity: 1 },
  { productId: 'P2', price: 500, quantity: 2 },
];

try {
  console.table(calculateCart(items, 'SAVE10'));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
