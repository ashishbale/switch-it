import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { useProducts } from '../context/ProductContext';

const ProductListingPage = () => {
    const { products, selectedCategory, setSelectedCategory } = useProducts();
    const [searchParams] = useSearchParams();
    const [priceRange, setPriceRange] = useState(200);
    const [selectedSize, setSelectedSize] = useState("All");

    const sizes = ["All", "S", "M", "L", "XL"];

    useEffect(() => {
        const categoryParam = searchParams.get('category');
        if (categoryParam) {
            setSelectedCategory(categoryParam);
        }
    }, [searchParams, setSelectedCategory]);

    const filteredProducts = products.filter(product => {
        const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
        const matchesPrice = product.price <= priceRange;
        return matchesCategory && matchesPrice;
    });

    const handleCategoryChange = (category) => {
        setSelectedCategory(category);
    };

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12">
            {/* Minimal Header */}
            <div className="mb-12 border-b border-gray-100 pb-8 flex flex-col sm:flex-row justify-between items-center sm:items-end gap-6">
                <div className="text-center sm:text-left">
                    <h1 className="text-xl font-medium tracking-widest uppercase mb-2">
                        {selectedCategory === "All" ? "Collection" : selectedCategory}
                    </h1>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">
                        {filteredProducts.length} Results
                    </p>
                </div>

                <div className="flex gap-4 sm:gap-8">
                    {["Men", "Women"].map(cat => (
                        <button
                            key={cat}
                            onClick={() => handleCategoryChange(cat)}
                            className={`text-[11px] uppercase tracking-widest font-bold pb-1 border-b-2 transition-all ${selectedCategory === cat ? 'border-primary text-black' : 'border-transparent text-gray-400 hover:text-black'}`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-16">
                {/* Filters Sidebar */}
                <aside className="lg:w-48 space-y-12 shrink-0">
                    <div className="space-y-6">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-black">Price Limit</h4>
                        <input
                            type="range"
                            min="0"
                            max="200"
                            value={priceRange}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="w-full h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-primary"
                        />
                        <p className="text-[11px] text-gray-500 font-medium tracking-tight">Up to ${priceRange}</p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-[10px] font-bold uppercase tracking-widest text-black">Size</h4>
                        <div className="flex flex-wrap gap-2">
                            {sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-3 py-1.5 text-[10px] font-bold border transition-all ${selectedSize === size ? 'border-black bg-black text-white' : 'border-gray-100 text-gray-400 hover:border-gray-300'}`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                </aside>

                {/* Grid */}
                <div className="flex-1">
                    {filteredProducts.length > 0 ? (
                        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-8 gap-y-16">
                            {filteredProducts.map(product => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="py-20 text-center">
                            <p className="text-[11px] uppercase tracking-widest text-gray-400">No pieces found in this selection.</p>
                            <button onClick={() => setSelectedCategory("All")} className="mt-4 link-minimal">View All</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductListingPage;
