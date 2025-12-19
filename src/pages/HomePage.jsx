import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import bgimage from '../assets/switch.png';

const HERO_IMAGES = [
    bgimage,
    "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    "https://images.unsplash.com/photo-1445205170230-053b830c6050?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80",
    "https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
];

const HomePage = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="space-y-0">
            {/* Hero Section */}
            <section className="relative h-[85vh] w-full overflow-hidden bg-white">
                <AnimatePresence initial={false}>
                    <motion.img
                        key={currentImage}
                        src={HERO_IMAGES[currentImage]}
                        alt="Hero"
                        initial={{ opacity: 0, scale: 1.05 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        //
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                </AnimatePresence>

                <div className="absolute inset-0 bg-black/5 flex flex-col items-center justify-center text-center px-4 z-10">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <motion.h1
                                className="text-white text-3xl md:text-5xl font-medium tracking-[0.2em] uppercase drop-shadow-sm leading-tight overflow-hidden flex flex-wrap justify-center gap-x-[0.3em]"
                                initial="hidden"
                                animate="visible"
                                variants={{
                                    hidden: { opacity: 1 },
                                    visible: {
                                        opacity: 1,
                                        transition: {
                                            staggerChildren: 0.2
                                        }
                                    }
                                }}
                            >
                                {"New Season Arrivals".split(" ").map((word, i) => (
                                    <motion.span
                                        key={i}
                                        variants={{
                                            hidden: { y: "100%", opacity: 0 },
                                            visible: {
                                                y: 0,
                                                opacity: 1,
                                                transition: { duration: 1, ease: [0.16, 1, 0.3, 1] }
                                            }
                                        }}
                                        className="inline-block"
                                    >
                                        {word}
                                    </motion.span>
                                ))}
                            </motion.h1>
                            <p className="text-white/80 text-[10px] items-center justify-center font-bold uppercase tracking-[0.5em]">
                                editorial collection
                            </p>
                        </div>
                        <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6">
                            <Link to="/shop?category=Men" className="bg-white text-black px-8 sm:px-10 py-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                                Shop Men
                            </Link>
                            <Link to="/shop?category=Women" className="bg-white text-black px-8 sm:px-10 py-3 text-[10px] sm:text-[11px] font-bold uppercase tracking-widest hover:bg-black hover:text-white transition-all">
                                Shop Women
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Binary Categories */}
            <section className="grid grid-cols-1 md:grid-cols-2 min-h-screen w-full">
                {/* Men Card */}
                <Link
                    to="/shop?category=Men"
                    className="relative group overflow-hidden border-b md:border-b-0 md:border-r border-gray-100 h-[60vh] md:h-auto"
                >
                    <img
                        src="https://plus.unsplash.com/premium_photo-1727967189498-fb2c7d0a1e30?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                        alt="Men"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-500 flex flex-col items-center justify-center">
                        <span className="text-white text-[10px] items-center justify-center font-bold tracking-[0.4em] uppercase mb-4 opacity-0 group-hover:opacity-100 transition-opacity">Explore</span>
                        <h2 className="text-white text-2xl font-medium tracking-[0.3em] uppercase">Men</h2>
                    </div>
                </Link>

                {/* Women Card */}
                <Link
                    to="/shop?category=Women"
                    className="relative group overflow-hidden h-[60vh] md:h-auto"
                >
                    <img
                        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                        alt="Women"
                        className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
                    />
                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-all duration-500 flex flex-col items-center justify-center">
                        <span className="text-white text-[10px] items-center justify-center font-bold tracking-[0.4em] uppercase mb-4 opacity-0 group-hover:opacity-100 transition-opacity">Explore</span>
                        <h2 className="text-white text-2xl font-medium tracking-[0.3em] uppercase">Women</h2>
                    </div>
                </Link>
            </section>
        </div>
    );
};

export default HomePage;
