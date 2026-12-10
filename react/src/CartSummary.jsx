import React, { useState } from 'react';

export default function CartSummary({ items, coupon = '', onQuantityChange }) {
  const [error, setError] = useState('');
  const subtotal = items.reduce((sum, item) => sum + Math.round(item.price * 100) * item.quantity, 0);
  const discount = coupon === 'SAVE10' && subtotal >= 200000 ? Math.round(subtotal / 10) : 0;
  const tax = Math.round((subtotal - discount) / 20);
  const total = subtotal - discount + tax;

  function changeQuantity(item, value) {
    const quantity = Number(value);

    if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > item.stock) {
      setError(`${item.productId}: enter a whole number from 1 to ${item.stock}.`);
      return;
    }

    setError('');
    onQuantityChange(item.productId, quantity);
  }

  function money(cents) {
    return (cents / 100).toFixed(2);
  }

  if (items.length === 0) return <p>Your cart is empty.</p>;

  return (
    <section aria-label="Cart items and totals">
      <div className="table-wrap">
        <table>
          <thead>
            <tr><th>Product</th><th>Price</th><th>Stock</th><th>Quantity</th><th>Line total</th></tr>
          </thead>
          <tbody>
            {items.map(item => (
              <tr key={item.productId}>
                <td>{item.productId}</td>
                <td>{money(Math.round(item.price * 100))}</td>
                <td>{item.stock}</td>
                <td>
                  <input
                    type="number"
                    aria-label={`Quantity for ${item.productId}`}
                    min="1"
                    max={item.stock}
                    step="1"
                    value={item.quantity}
                    onChange={event => changeQuantity(item, event.target.value)}
                  />
                </td>
                <td>{money(Math.round(item.price * 100) * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {error && <p className="error" role="alert">{error}</p>}
      <p>Coupon: {coupon || 'None'}</p>
      {coupon === 'SAVE10' && <p>SAVE10 gives 10% off orders of 2,000 or more.</p>}
      <dl aria-live="polite">
        <div><dt>Subtotal</dt><dd>{money(subtotal)}</dd></div>
        <div><dt>Discount</dt><dd>{money(discount)}</dd></div>
        <div><dt>Tax (5% after discount)</dt><dd>{money(tax)}</dd></div>
        <div className="total"><dt>Grand total</dt><dd>{money(total)}</dd></div>
      </dl>
    </section>
  );
}
