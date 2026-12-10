import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import CartSummary from './CartSummary.jsx';
import './style.css';

function App() {
  const [items, setItems] = useState([
    { productId: 'P1', price: 1200, quantity: 1, stock: 3 },
    { productId: 'P2', price: 500, quantity: 2, stock: 5 },
  ]);

  function changeQuantity(productId, quantity) {
    setItems(current => current.map(item =>
      item.productId === productId ? { ...item, quantity } : item
    ));
  }
  

  return (
    <main>
      <h1>Cart Summary</h1>
      <CartSummary items={items} coupon="SAVE10" onQuantityChange={changeQuantity} />
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);
