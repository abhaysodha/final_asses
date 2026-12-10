const products = ['P1', 'P2'];

export function calculateCart(items, coupon = '') {
  if (!Array.isArray(items)) {
    throw new TypeError('items must be an array.');
  }

  let subtotal = 0;

  for (const item of items) {
    if (item === null || typeof item !== 'object' || Array.isArray(item)) {
      throw new TypeError('each cart item must be an object.');
    }

    const { productId, price, quantity } = item;

    if (!products.includes(productId)) {
      throw new Error('unknown product id. use P1 or P2.');
    }

    if (!Number.isSafeInteger(quantity) || quantity <= 0) {
      throw new RangeError('quantity must be a positive whole number.');
    }

    if (!Number.isFinite(price) || price < 0) {
      throw new Error('price must be a non-negative number.');
    }

    subtotal += Math.round(price * 100) * quantity;
  }

  const discount = coupon === 'SAVE10' && subtotal >= 200000 ? Math.round(subtotal / 10) : 0;
  const tax = Math.round((subtotal - discount) / 20);
  const grandTotal = subtotal - discount + tax;

  if (!Number.isSafeInteger(subtotal) || !Number.isSafeInteger(grandTotal)) {
    throw new Error('cart total is too large.');
  }

  return {
    subtotal: subtotal / 100,
    discount: discount / 100,
    tax: tax / 100,
    grandTotal: grandTotal / 100,
  };
}