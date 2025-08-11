import React, { useEffect, useState } from "react";

export default function Products({ cart, toggleCartItem }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {products.map((product) => {
        const inCart = cart.some((item) => item.id === product.id);
        return (
          <div key={product.id} className="border p-4 rounded shadow-md">
            <img
              src={product.image}
              alt={product.title}
              className="h-40 mx-auto object-contain"
            />
            <h2 className="text-lg font-semibold mt-2">{product.title}</h2>
            <p className="text-gray-700">${product.price}</p>
            <button
              onClick={() => toggleCartItem(product)}
              className={`mt-3 w-full py-2 rounded text-white ${
                inCart ? "bg-red-500" : "bg-green-500"
              }`}
            >
              {inCart ? "Remove from Cart" : "Add to Cart"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
