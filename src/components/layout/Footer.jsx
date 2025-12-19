import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white py-12 border-t border-gray-100 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
                    <div className="space-y-4">
                        <Link to="/" className="text-sm font-bold tracking-[0.2em] text-black block">
                            SWITCH IT
                        </Link>
                        <div className="flex gap-8">
                            <Link to="/shop?category=Men" className="link-minimal">Men</Link>
                            <Link to="/shop?category=Women" className="link-minimal">Women</Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
                        <div className="space-y-3">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-black mb-4">Support</h4>
                            <Link to="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">shipping</Link>
                            <Link to="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">returns</Link>
                            <Link to="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">contact</Link>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-black mb-4">Legal</h4>
                            <Link to="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">privacy</Link>
                            <Link to="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">terms</Link>
                        </div>
                        <div className="space-y-3">
                            <h4 className="text-[10px] font-bold uppercase tracking-widest text-black mb-4">Social</h4>
                            <a href="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">instagram</a>
                            <a href="#" className="link-minimal block text-gray-500 font-normal lowercase tracking-normal">tiktok</a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-50">
                    <p className="text-[10px] text-gray-300 font-medium uppercase tracking-widest">
                        © 2025 Switch It. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
