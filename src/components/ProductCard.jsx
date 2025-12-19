import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Eye, Star } from 'lucide-react';
import Button from './ui/Button';
import { useCart } from '../context/CartContext';
import { motion } from 'framer-motion';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();

    return (
        <div className="group relative flex flex-col">
            <Link to={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-gray-50">
                <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        addToCart(product);
                    }}
                    className="absolute inset-x-0 bottom-0 py-3 bg-white/95 text-black text-[10px] items-center justify-center font-bold uppercase tracking-[0.2em] transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 hover:bg-black hover:text-white"
                >
                    Add to Cart
                </button>
            </Link>

            <div className="mt-4 flex flex-col items-start text-left space-y-1">
                <Link to={`/product/${product.id}`} className="block">
                    <h3 className="text-[12px] font-normal text-black uppercase tracking-widest line-clamp-1">
                        {product.title}
                    </h3>
                </Link>
                <p className="text-[12px] font-medium text-black tracking-widest">
                    ${product.price}
                </p>
            </div>
        </div>
    );
};

export default ProductCard;
