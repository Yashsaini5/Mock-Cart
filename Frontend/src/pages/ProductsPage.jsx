import React, { useEffect, useState } from 'react';
import { CircularProgress } from '@mui/material';
import ProductCard from '../components/ProductCard';
import { useCart } from '../context/CartContext';

export default function ProductsPage() {
  const [products, setProducts] = useState(null);
  const { addToCart } = useCart();
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  useEffect(() => {
    fetch(backendUrl + '/api/products')
      .then((r) => r.json())
      .then(setProducts)
      .catch(console.error);
  }, []);

  if (!products) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <CircularProgress />
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '24px',
        padding: '24px',
        maxWidth: '1200px',
        margin: '0 auto',
      }}
    >
      {products.map((product) => (
        <div key={product._id || product.id}>
          <ProductCard product={product} onAdd={() => addToCart(product._id)} />
        </div>
      ))}
    </div>
  );
}
