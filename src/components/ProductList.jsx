import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const ProductList = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => setProducts(data));
  }, []);
  return (
    <>
      <div className="relative w-screen">
        <img
          src="img1.png"
          alt=""
          className="w-screen h-[450px] overflow-hidden object-cover"
        />

        <h1 className="absolute inset-0 text-slate-800 flex items-start m-[15px] justify-center text-8xl font-bold drop-shadow-lg tracking-wide">
          mini-MOB
        </h1>
      </div>

      <div className="p-10">
        <h2 className="text-3xl font-mono mb-4">Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.length === 0 ? (
            <p>Loading....</p>
          ) : (
            products.map((p) => (
              <div
                key={p.id}
                className="p-4 bg-white dark:bg-gray-800 shadow-md rounded-lg flex flex-col items-center hover:scale-105 transition-transform"
              >
                <div>
                  <img
                    src={p.image}
                    alt="Something went wrong..."
                    className="w-32 h-32 object-contain"
                  />
                </div>
                <Link
                  to={`/product/${p.id}`}
                  className="mt-3 text-center font-semibold text-gray-800 dark:text-gray-200 hover:underline"
                >
                  {p.title}
                </Link>{" "}
                - <p className="mt-1 text-green-600 font-bold">${p.price}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
};

export default ProductList;
