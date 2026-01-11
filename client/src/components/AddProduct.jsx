import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Upload, CheckCircle } from 'lucide-react';

const AddProduct = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        title: '',
        price: '',
        category: '',
        image: '',
        description: ''
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/products', formData);
            // Show success
            navigate('/');
        } catch (error) {
            console.error("Error adding product", error);
            alert("Failed to add product");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="animate-fade-in">
            <h2 className="text-xl font-bold mb-6 cosmic-text">🌟 Add New Item</h2>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-semibold text-star-white/50 mb-1 ml-1">Product Title</label>
                    <input
                        type="text"
                        name="title"
                        required
                        placeholder="e.g. Silk Summer Dress"
                        className="glass-input"
                        value={formData.title}
                        onChange={handleChange}
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1 ml-1">Price ($)</label>
                        <input
                            type="number"
                            name="price"
                            required
                            placeholder="99.99"
                            className="glass-input"
                            value={formData.price}
                            onChange={handleChange}
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-semibold text-slate-400 mb-1 ml-1">Category</label>
                        <input
                            type="text"
                            name="category"
                            placeholder="Dresses"
                            className="glass-input"
                            value={formData.category}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1 ml-1">Image URL</label>
                    <input
                        type="url"
                        name="image"
                        required
                        placeholder="https://..."
                        className="glass-input"
                        value={formData.image}
                        onChange={handleChange}
                    />
                </div>

                <div>
                    <label className="block text-xs font-semibold text-slate-400 mb-1 ml-1">Description</label>
                    <textarea
                        name="description"
                        rows="3"
                        placeholder="Product details..."
                        className="glass-input resize-none"
                        value={formData.description}
                        onChange={handleChange}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="primary-btn w-full mt-4"
                >
                    {loading ? 'Adding...' : (
                        <>
                            <CheckCircle size={18} /> Publish Product
                        </>
                    )}
                </button>
            </form>
        </div>
    );
};

export default AddProduct;
