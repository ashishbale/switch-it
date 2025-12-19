import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, LogOut } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useProducts } from '../../context/ProductContext';
import Button from '../ui/Button';
import Input from '../ui/Input';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { cartCount } = useCart();
    const { user } = useAuth();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Men', path: '/shop?category=Men' },
        { name: 'Women', path: '/shop?category=Women' },
        { name: 'Cart', path: '/cart' },
        { name: 'Account', path: user ? '/profile' : '/login' },
    ];

    return (
        <nav className="sticky top-0 z-50 bg-white border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-14 md:h-16">
                    {/* Logo */}
                    <Link to="/" className="text-base font-bold tracking-[0.2em] text-black">
                        SWITCH IT
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-12">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="link-minimal relative"
                            >
                                {link.name}
                                {link.name === 'Cart' && cartCount > 0 && (
                                    <span className="ml-1 text-[9px] text-primary">({cartCount})</span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="md:hidden p-2 text-black"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="md:hidden bg-white border-t border-gray-100 absolute w-full left-0 shadow-lg"
                    >
                        <div className="px-4 py-8 flex flex-col items-center space-y-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="link-minimal text-sm"
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    {link.name}
                                    {link.name === 'Cart' && cartCount > 0 && (
                                        <span className="ml-1 text-[10px] text-primary">({cartCount})</span>
                                    )}
                                </Link>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
