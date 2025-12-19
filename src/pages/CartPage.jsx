import React from 'react';
import { Link } from 'react-router-dom';
import { Trash2, ArrowLeft, CreditCard, ShoppingBag, Plus, Minus, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
    const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

    const shipping = 0;
    const total = cartTotal + shipping;

    if (cart.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-sm font-bold tracking-[0.2em] uppercase mb-6">Your bag is empty</h2>
                <Link to="/shop" className="link-minimal text-[11px] font-bold uppercase tracking-widest border-b border-black pb-1">
                    Continue Shopping
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 md:py-20">
            <h1 className="text-sm font-bold tracking-[0.3em] uppercase mb-16 border-b border-gray-100 pb-8">Shopping Bag</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                {/* Left Side: Items & Shipping */}
                <div className="lg:col-span-8 space-y-16">
                    {/* Shipping Form */}
                    <div className="space-y-10">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">Shipping Address</h2>
                        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="col-span-2 space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Email</label>
                                <input type="email" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="email@address.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">First Name</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="Jane" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Last Name</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="Doe" />
                            </div>
                            <div className="col-span-2 space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Address</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="Street Name, Number" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">City</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="London" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Postal Code</label>
                                <input type="text" className="w-full border-b border-gray-200 py-3 text-[12px] focus:outline-none focus:border-black transition-colors" placeholder="E1 6AN" />
                            </div>
                        </form>
                    </div>

                    {/* Cart Items */}
                    <div className="space-y-8 pt-16 border-t border-gray-100">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">Review Items ({cart.length})</h2>
                        <div className="divide-y divide-gray-50">
                            {cart.map((item) => (
                                <div key={`${item.id}-${item.size}`} className="py-8 flex gap-4 sm:gap-8">
                                    <div className="w-20 h-28 sm:w-24 sm:h-32 bg-gray-50 shrink-0">
                                        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between py-1">
                                        <div className="flex flex-col sm:flex-row justify-between items-start gap-2">
                                            <div>
                                                <h3 className="text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-black mb-1">{item.title}</h3>
                                                <p className="text-[10px] text-gray-400 uppercase tracking-widest">Size: {item.size}</p>
                                            </div>
                                            <p className="text-[11px] font-bold text-black">${item.price}</p>
                                        </div>
                                        <div className="flex justify-between items-center pt-4 sm:pt-0">
                                            <div className="flex items-center border border-gray-100 p-0.5">
                                                <button onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)} className="px-2 text-gray-400 hover:text-black">—</button>
                                                <span className="px-3 text-[10px] font-bold">{item.quantity}</span>
                                                <button onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)} className="px-2 text-gray-400 hover:text-black">+</button>
                                            </div>
                                            <button onClick={() => removeFromCart(item.id, item.size)} className="text-[9px] uppercase tracking-widest text-gray-300 hover:text-black border-b border-gray-300">Remove</button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Side: Sticky Summary */}
                <div className="lg:col-span-4">
                    <div className="sticky top-28 space-y-10 border border-gray-100 p-8">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black pb-4 border-b border-gray-100">Order Summary</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between text-[11px] uppercase tracking-widest">
                                <span className="text-gray-400">Subtotal</span>
                                <span className="text-black font-bold">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-[11px] uppercase tracking-widest">
                                <span className="text-gray-400">Shipping</span>
                                <span className="text-black font-bold">Free</span>
                            </div>
                            <div className="pt-4 border-t border-gray-100 flex justify-between items-end">
                                <span className="text-[11px] font-bold uppercase tracking-[0.2em]">Total</span>
                                <span className="text-lg font-bold text-black">${total.toFixed(2)}</span>
                            </div>
                        </div>
                        <button className="w-full py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-all">
                            Complete Order
                        </button>
                        <div className="pt-6 space-y-4 text-center">
                            <p className="text-[9px] text-gray-300 uppercase tracking-widest">Standard Delivery within 2-4 working days</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
