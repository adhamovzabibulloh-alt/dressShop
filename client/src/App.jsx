import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import ProductList from './components/ProductList';
import AddProduct from './components/AddProduct';
import Cart from './components/Cart';
import BottomNav from './components/BottomNav';
import { CartProvider } from './context/CartContext';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        {/* Animated Stars Background */}
        <div className="stars"></div>

        <div className="relative min-h-screen pb-24 px-4 pt-6 z-10">
          <header className="mb-8 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold cosmic-text">
                ✨ Dress Shop
              </h1>
              <p className="text-cyan-glow/60 text-sm">Cosmic Collection 2025</p>
            </div>
            <div className="w-10 h-10 rounded-full p-[2px] animate-glow-pulse" style={{ background: 'linear-gradient(135deg, #00d4ff, #a855f7, #ff6b9d)' }}>
              <div className="w-full h-full rounded-full bg-space-dark flex items-center justify-center overflow-hidden">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
              </div>
            </div>
          </header>

          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/add" element={<AddProduct />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>

          <BottomNav />
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
