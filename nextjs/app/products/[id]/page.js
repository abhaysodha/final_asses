import { notFound } from 'next/navigation';

export default async function ProductPage({ params }) {
  const { id } = await params;
  const response = await fetch(`${process.env.PRODUCT_API_URL}/products/${encodeURIComponent(id)}`, {
    headers: { Authorization: `Bearer ${process.env.PRODUCT_API_KEY}` },
    cache: 'no-store',
  });

  if (response.status === 404) notFound();
  if (!response.ok) throw new Error('Could not load product.');

  const product = await response.json();
  if (!product) notFound();

  return <main><h1>{product.name}</h1><p>Price: {product.price}</p></main>;
}
