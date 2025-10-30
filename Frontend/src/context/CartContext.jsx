import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const backendUrl = import.meta.env.VITE_BACKEND_URL;

  const fetchCart = () => {
    const result = fetch(backendUrl + '/api/cart')
      .then((r) => r.json())
      .then((data) => setCart(data))
      .catch(console.error);
    return result;
  }

  const addToCart = (productId, qty = 1) => {
    const result = fetch(backendUrl + '/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, qty }),
    })
      .then((r) => r.json())  
      .then(() => setCart((prev) => {
        const existing = prev.find(p => p.id === productId);      
        if (existing) {
          return prev.map(p => p.id === productId ? { ...p, quantity: p.quantity + qty } : p);
        }
        return [...prev, { id: productId, quantity: qty }];
      }))
      .catch(console.error);
    return result;
  };

 const updateQuantity = (productId, quantity) => {
  const result = fetch(`${backendUrl}/api/cart/update`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity }),
  })
    .then((r) => r.json())
    .then((data) => {
      if (data.items) {
        setCart(data.items.map(i => ({
          id: i.productId._id,
          name: i.productId.name,
          price: i.productId.price,
          quantity: i.quantity,
          image: i.productId.image,
        })));
      }
    })
    .catch(console.error);

  return result;
};

  const removeFromCart = (id) => {
    const result = fetch(backendUrl + '/api/cart/remove', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: id }),
    })
      .then((r) => r.json())
      .then(() => {
        setCart((prev) => prev.filter(p => p.id !== id));
      })
      .catch(console.error);
    return result;
  };

  const itemCount = (cart || []).reduce((s, i) => s + i.quantity, 0);

  return (
    <CartContext.Provider value={{
      cart,
      setCart,
      drawerOpen,
      setDrawerOpen,
      fetchCart,
      addToCart,
      updateQuantity,
      removeFromCart,
      itemCount
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
