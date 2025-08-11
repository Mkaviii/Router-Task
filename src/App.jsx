import React, { useState } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import Products from "./pages/Products";
import Cart from "./pages/Cart";
import Navbar from "./components/Navbar";

export default function App() {
  const [cart, setCart] = useState([]);

  // Add/Remove from cart
  const toggleCartItem = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      return exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, { ...product, quantity: 1 }];
    });
  };

  // Remove completely
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Update quantity
  const updateQuantity = (id, qty) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: Math.max(1, qty) } : item
      )
    );
  };

  // Router config
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Navbar cartCount={cart.length} />,
      children: [
        {
          index: true,
          element: <Products cart={cart} toggleCartItem={toggleCartItem} />,
        },
        {
          path: "cart",
          element: (
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          ),
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
}
