import React from 'react';
import CartDrawer from './components/CartDrawer';
import NavBar from './components/NavBar';
import ProductsPage from './pages/ProductsPage';
import { CartProvider } from './context/CartContext';
import { useCart } from './context/CartContext';
import CartItem from './components/CartItem';

function AppContent() {
  const { drawerOpen, setDrawerOpen, updateQuantity, removeFromCart } = useCart();

  return (
    <div className="min-h-screen bg-gray-50">
      <NavBar />
      <ProductsPage />
      <CartDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        items={CartItem}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <AppContent />
    </CartProvider>
  );
}
