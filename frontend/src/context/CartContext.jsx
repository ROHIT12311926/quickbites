import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

const STORAGE_KEY = "zomato_cart_v1";

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ restaurant: null, items: [] });

  useEffect(() => {
    const saved = sessionStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setCart(JSON.parse(saved));
      } catch {
        /* ignore */
      }
    }
  }, []);

  useEffect(() => {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  }, [cart]);

  const addToCart = (foodItem, restaurantId) => {
    setCart((prev) => {
      // switching restaurants clears cart
      if (prev.restaurant && prev.restaurant !== restaurantId) {
        return {
          restaurant: restaurantId,
          items: [{ foodItem: foodItem._id, name: foodItem.name, price: foodItem.price, quantity: 1 }],
        };
      }
      const existing = prev.items.find((i) => i.foodItem === foodItem._id);
      let items;
      if (existing) {
        items = prev.items.map((i) =>
          i.foodItem === foodItem._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        items = [...prev.items, { foodItem: foodItem._id, name: foodItem.name, price: foodItem.price, quantity: 1 }];
      }
      return { restaurant: restaurantId, items };
    });
  };

  const decreaseFromCart = (foodItemId) => {
    setCart((prev) => {
      const items = prev.items
        .map((i) => (i.foodItem === foodItemId ? { ...i, quantity: i.quantity - 1 } : i))
        .filter((i) => i.quantity > 0);
      return { ...prev, restaurant: items.length ? prev.restaurant : null, items };
    });
  };

  const removeFromCart = (foodItemId) => {
    setCart((prev) => {
      const items = prev.items.filter((i) => i.foodItem !== foodItemId);
      return { ...prev, restaurant: items.length ? prev.restaurant : null, items };
    });
  };

  const clearCart = () => setCart({ restaurant: null, items: [] });

  const total = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = cart.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider
      value={{ cart, addToCart, decreaseFromCart, removeFromCart, clearCart, total, itemCount }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
