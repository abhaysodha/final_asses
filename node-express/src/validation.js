export function fail(status, message) {
  throw Object.assign(new Error(message), { status });
}

export function validateOrder(body) {
  if (!body || Object.keys(body).some(key => key !== 'items')
    || !Array.isArray(body.items) || body.items.length < 1 || body.items.length > 50) {
    fail(400, 'Send an items array containing 1 to 50 products.');
  }
  const ids = new Set();
  for (const item of body.items) {
    if (!item || Object.keys(item).some(key => !['productId', 'quantity'].includes(key))
      || typeof item.productId !== 'string' || !/^[A-Za-z0-9_-]{1,40}$/.test(item.productId)
      || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 1000) {
      fail(400, 'Each item needs a productId and a whole-number quantity from 1 to 1000.');
    }
    if (ids.has(item.productId)) fail(400, 'Duplicate product IDs are not allowed.');
    ids.add(item.productId);
  }
  return body.items;
}
