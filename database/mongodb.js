import { Schema, model } from 'mongoose';

const productSchema = new Schema({
  _id: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, validate: Number.isInteger },
  active: { type: Boolean, default: true },
});

const itemSchema = new Schema({
  productId: { type: String, ref: 'Product', required: true },
  price: { type: Number, required: true, min: 0 },
  quantity: { type: Number, required: true, min: 1, validate: Number.isInteger },
}, { _id: false });

const orderSchema = new Schema({
  userId: { type: Number, required: true, min: 1, validate: Number.isInteger },
  items: { type: [itemSchema], required: true, validate: items => items.length > 0 },
  total: { type: Number, required: true, min: 0 },
  status: { type: String, enum: ['pending', 'completed', 'cancelled'], default: 'pending' },
});

export const Product = model('Product', productSchema);
export const Order = model('Order', orderSchema);

export function findLowStock() {
  return Product.find({ active: true, stock: { $lt: 5 } });
}
