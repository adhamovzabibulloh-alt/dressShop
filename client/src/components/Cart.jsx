import React, { useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { Trash2, Rocket } from 'lucide-react';

const Cart = () => {
    const { cart, removeFromCart, totalPrice } = useCart();
    const tg = window.Telegram?.WebApp;

    useEffect(() => {
        if (tg) {
            tg.MainButton.text = "🚀 PAY $" + totalPrice.toFixed(2);
            tg.MainButton.color = "#00d4ff";
            tg.MainButton.textColor = "#0a0a1a";
            if (cart.length > 0) {
                tg.MainButton.show();
            } else {
                tg.MainButton.hide();
            }

            tg.onEvent('mainButtonClicked', onCheckout);

            return () => {
                tg.offEvent('mainButtonClicked', onCheckout);
                tg.MainButton.hide();
            };
        }
    }, [cart, totalPrice]);

    const onCheckout = () => {
        if (!tg) {
            console.log("Not in Telegram, cannot checkout.");
            return;
        }

        const data = JSON.stringify({
            products: cart,
            total_price: totalPrice
        });

        tg.sendData(data);
    };

    return (
        <div className="animate-fade-in pb-20">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Rocket size={24} className="text-cyan-glow" />
                <span className="cosmic-text">Your Cart</span>
            </h2>

            {cart.length === 0 ? (
                <div className="text-center py-20 glass-panel">
                    <p className="text-star-white/50">Your cart is empty in this galaxy.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {cart.map((item) => (
                        <div key={item.id} className="glass-panel p-3 flex gap-4 items-center">
                            <img
                                src={item.image}
                                alt={item.title}
                                className="w-16 h-16 rounded-md object-cover border border-cyan-glow/20"
                            />
                            <div className="flex-1 min-w-0">
                                <h3 className="font-semibold text-sm truncate text-star-white">{item.title}</h3>
                                <p className="text-xs text-cyan-glow">
                                    ${item.price} x {item.quantity}
                                </p>
                            </div>
                            <button
                                onClick={() => removeFromCart(item.id)}
                                className="p-2 rounded-full text-star-white/40 hover:text-nebula-pink hover:bg-nebula-pink/10 transition-all"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    ))}

                    <div className="mt-8 p-4 glass-panel" style={{ background: 'linear-gradient(135deg, rgba(0,212,255,0.1), rgba(168,85,247,0.1), rgba(255,107,157,0.1))' }}>
                        <div className="flex justify-between items-center text-lg font-bold">
                            <span className="text-star-white">Total</span>
                            <span className="cosmic-text">${totalPrice.toFixed(2)}</span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
