import React from "react";
import { Link, Outlet } from "react-router";

export default function Navbar({ cartCount }) {
  return (
    <>
      <nav className="bg-blue-600 p-4 flex justify-between items-center text-white">
        <Link to="/" className="text-xl font-bold">FakeStore</Link>
        <Link to="/cart" className="relative">
          🛒 Cart
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-3 bg-red-500 text-xs px-2 py-0.5 rounded-full">
              {cartCount}
            </span>
          )}
        </Link>
      </nav>
      {/* This is where child routes (Products / Cart) render */}
      <Outlet />
    </>
  );
}
