import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

function Cart() {
  const { items, total } = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  if (items.length === 0) {
    return <p>Your cart is empty</p>;
  }

  const handleCheckout = () => {
    alert("Checkout Successful!");
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
  <h2 className="text-2xl font-bold mb-4 text-gray-800 dark:text-gray-200">
    Cart
  </h2>

  {items.length === 0 ? (
    <p className="text-gray-600 dark:text-gray-400">Your cart is empty</p>
  ) : (
    items.map((item) => (
      <div
        key={item.id}
        className="flex justify-between items-center border-b border-gray-300 dark:border-gray-700 py-3"
      >
        <div>
          <p className="font-semibold text-gray-800 dark:text-gray-200">
            {item.title}{" "}
            <span className="text-sm text-gray-500">(x{item.quantity})</span>
          </p>
          <p className="text-green-600 font-bold">
            ${item.price * item.quantity}
          </p>
        </div>
        <button
          onClick={() => dispatch(removeFromCart(item.id))}
          className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
        >
          Remove
        </button>
      </div>
    ))
  )}

  <h3 className="mt-4 text-xl font-semibold text-gray-800 dark:text-gray-200">
    Total: ${total.toFixed(2)}
  </h3>

  <button
    onClick={handleCheckout}
    className="mt-5 w-full px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
  >
    Checkout
  </button>
</div>
  );
}

export default Cart;
