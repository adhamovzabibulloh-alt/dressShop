import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Sparkles, ShoppingCart, Rocket } from 'lucide-react';
import { useCart } from '../context/CartContext';

const ProductList = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { addToCart } = useCart();

    const fetchProducts = async () => {
        try {
            const res = await axios.get('/api/products');
            setProducts(res.data);
        } catch (error) {
            console.error("Error fetching products", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center mt-20">
                <div className="w-8 h-8 border-4 border-cyan-glow border-t-transparent rounded-full animate-spin"></div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-2 gap-4 pb-4 animate-fade-in">
            {products.map((product) => (
                <div key={product.id} className="glass-panel overflow-hidden group">
                    <div className="relative aspect-[3/4] overflow-hidden">
                        <img
                            src={product.image || 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&q=80'}
                            alt={product.title}
                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                        <div className="absolute top-2 right-2 backdrop-blur-md text-xs font-bold px-2 py-1 rounded-full text-cyan-glow border border-cyan-glow/30" style={{ background: 'rgba(0,0,0,0.5)' }}>
                            ${product.price}
                        </div>
                    </div>
                    <div className="p-3">
                        <div className="text-xs text-nebula-pink mb-1 font-medium">{product.category || 'Fashion'}</div>
                        <h3 className="font-semibold text-sm truncate mb-2 text-star-white">{product.title}</h3>
                        <button
                            onClick={() => addToCart(product)}
                            className="w-full py-2 rounded-lg text-xs font-semibold transition-all flex items-center justify-center gap-2 border border-cyan-glow/30 text-cyan-glow hover:bg-cyan-glow/10 hover:shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                        >
                            <ShoppingCart size={14} /> Add to Cart
                        </button>
                    </div>
                </div>
            ))}

            {products.length === 0 && (
                <div className="col-span-2 text-center py-20 glass-panel">
                    <Rocket className="mx-auto mb-2 text-cyan-glow opacity-50" size={32} />
                    <p className="text-star-white/50">No products in the galaxy yet. Add some!</p>
                </div>
            )}
        </div>
    );
};

export default ProductList;
