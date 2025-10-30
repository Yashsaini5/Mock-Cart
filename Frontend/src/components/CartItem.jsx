import React from 'react';
import { useCart } from '../context/CartContext';

function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="flex items-center justify-between bg-white shadow-md rounded-lg p-4 mb-3">
      <div className="flex items-center gap-4">
        <img
          src={item.image}
          alt={item.name}
          className="w-20 h-20 object-cover rounded-lg"
        />
        <div>
          <h3 className="text-lg font-semibold">{item.name}</h3>
          <p className="text-gray-600">₹{item.price}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Quantity Controls */}
        <button
          onClick={() => updateQuantity(item.id, item.quantity - 1)}
          className="px-2 py-1 border rounded hover:bg-gray-100"
        >
          -
        </button>
        <span>{item.quantity}</span>
        <button
          onClick={() => updateQuantity(item.id, item.quantity + 1)}
          className="px-2 py-1 border rounded hover:bg-gray-100"
        >
          +
        </button>

        {/* Remove Button */}
        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500 ml-4 font-medium hover:underline"
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;
