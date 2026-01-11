import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, PlusCircle, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

const BottomNav = () => {
    const location = useLocation();
    const { cart } = useCart();

    const isActive = (path) => location.pathname === path;
    const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <div className="fixed bottom-0 left-0 right-0 backdrop-blur-lg border-t border-cyan-glow/20 p-4 pb-6 z-50" style={{ background: 'rgba(10, 10, 26, 0.9)' }}>
            <div className="flex justify-around items-center max-w-md mx-auto">
                <Link to="/" className={`flex flex-col items-center gap-1 transition-all ${isActive('/') ? 'text-cyan-glow' : 'text-star-white/40'}`}>
                    <ShoppingBag size={24} strokeWidth={isActive('/') ? 2.5 : 2} className={isActive('/') ? 'drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]' : ''} />
                    <span className="text-xs font-medium">Store</span>
                </Link>

                <Link to="/cart" className={`relative flex flex-col items-center gap-1 transition-all ${isActive('/cart') ? 'text-cyan-glow' : 'text-star-white/40'}`}>
                    <div className="relative">
                        <ShoppingCart size={24} strokeWidth={isActive('/cart') ? 2.5 : 2} className={isActive('/cart') ? 'drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]' : ''} />
                        {cartCount > 0 && (
                            <div className="absolute -top-2 -right-2 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse" style={{ background: 'linear-gradient(135deg, #00d4ff, #ff6b9d)' }}>
                                {cartCount}
                            </div>
                        )}
                    </div>
                    <span className="text-xs font-medium">Cart</span>
                </Link>

                <Link to="/add" className={`flex flex-col items-center gap-1 transition-all ${isActive('/add') ? 'text-cyan-glow' : 'text-star-white/40'}`}>
                    <PlusCircle size={24} strokeWidth={isActive('/add') ? 2.5 : 2} className={isActive('/add') ? 'drop-shadow-[0_0_8px_rgba(0,212,255,0.6)]' : ''} />
                    <span className="text-xs font-medium">Add</span>
                </Link>
            </div>
        </div>
    );
};

export default BottomNav;
