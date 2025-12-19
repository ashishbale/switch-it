import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { Star, Minus, Plus, ShoppingCart, Truck, ShieldCheck, RefreshCw } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';

const ProductDetailPage = () => {
    const { id } = useParams();
    const { getProductById } = useProducts();
    const { addToCart } = useCart();
    const product = getProductById(id);

    const [selectedSize, setSelectedSize] = useState('M');

    if (!product) {
        return <div className="text-center py-20 uppercase tracking-widest text-[11px]">Product not found</div>;
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 md:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                {/* Gallery */}
                <div className="lg:col-span-8 bg-gray-50 aspect-[3/4] overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-full h-full object-cover"
                    />
                </div>

                {/* Product Info */}
                <div className="lg:col-span-4 flex flex-col pt-4">
                    <div className="space-y-6 mb-12">
                        <h1 className="text-xl font-medium text-black uppercase tracking-widest leading-tight">
                            {product.title}
                        </h1>
                        <p className="text-lg font-medium text-black tracking-widest">
                            ${product.price}
                        </p>
                        <div className="pt-6 border-t border-gray-100">
                            <p className="text-[12px] text-gray-500 leading-relaxed tracking-wide lowercase italic font-normal">
                                {product.description}
                            </p>
                        </div>
                    </div>

                    {/* Size Selector */}
                    <div className="space-y-6 mb-12">
                        <div className="flex justify-between items-center">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-black">Select Size</h4>
                            <button className="text-[10px] text-gray-400 underline underline-offset-4">Size Guide</button>
                        </div>
                        <div className="grid grid-cols-4 gap-2">
                            {['S', 'M', 'L', 'XL'].map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`py-3 text-[11px] font-bold border transition-all ${selectedSize === size
                                        ? 'border-black bg-black text-white'
                                        : 'border-gray-100 text-gray-400 hover:border-gray-300'
                                        }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Add to Cart */}
                    <button
                        onClick={() => addToCart(product, 1, selectedSize)}
                        className="w-full py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-all mb-8"
                    >
                        Add to Cart
                    </button>

                    {/* Minimal Footer Info */}
                    <div className="space-y-4 pt-10 border-t border-gray-100">
                        <div className="flex items-center gap-4 text-[10px] uppercase tracking-widest text-gray-400 font-medium">
                            <span>SHIPPING</span> — <span>RETURNS</span> — <span>COMPOSITION</span>
                        </div>
                        <p className="text-[10px] text-gray-300 tracking-wider">REF. {product.id.toString().padStart(6, '0')}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetailPage;
