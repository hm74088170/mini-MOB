import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ProductList from "./components/ProductList";
import ProductDetail from "./components/ProductDetail";
import Cart from "./components/Cart";
import './App.css'
import { useTheme } from "./context/ThemeContext";

function App() {
  const { theme, toggleTheme } = useTheme();


  return (
    <div className={`min-h-screen ${theme === "light" ? "bg-gray-100 text-gray-900" : "bg-gray-900 text-gray-100"} transition`}>

  <header className="flex justify-between items-center p-4 bg-blue-600 text-white shadow-md">
    <h1 className="text-xl font-bold">mini-MOB</h1>
    <button
      onClick={toggleTheme}
      className="px-3 py-1 bg-white text-blue-600 rounded hover:bg-gray-200 transition"
    >
      Switch to {theme === "light" ? "Dark" : "Light"}
    </button>
  </header>

  <nav className="p-4 bg-blue-500 text-white flex justify-end  gap-4">
    <Link to="/" className="hover:underline">Home</Link>
    <Link to="/cart" className="hover:underline mr-9">Cart</Link>
  </nav>

  <main>
    <Routes>
      <Route path="/" element={<ProductList />} />
      <Route path="/product/:id" element={<ProductDetail />} />
      <Route path="/cart" element={<Cart />} />
    </Routes>
  </main>
</div>

  );
}

export default App
