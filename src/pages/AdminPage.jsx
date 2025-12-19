import React, { useState } from 'react';
import { useProducts } from '../context/ProductContext';
import Button from '../components/ui/Button';
import { Package, Plus, Edit, Trash } from 'lucide-react';

const AdminPage = () => {
    const { allProducts } = useProducts();
    const [products] = useState(allProducts);

    // This is a visual-only admin panel as we are mocking functionality
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
                <div>
                    <span className="text-primary font-semibold text-[10px] uppercase tracking-[0.4em] mb-2 block">ADMINISTRATION</span>
                    <h1 className="text-3xl font-semibold text-gray-900 tracking-tight uppercase">DASHBOARD</h1>
                </div>
                <Button className="rounded-full h-11 px-8 font-semibold uppercase tracking-widest gap-2 bg-gray-900 text-white hover:bg-gray-800">
                    <Plus size={16} strokeWidth={2.5} /> NEW ARRIVAL
                </Button>
            </div>

            <div className="bg-white border border-gray-100 rounded-2xl shadow-soft overflow-hidden">
                <div className="p-8 border-b border-gray-50 flex items-center gap-6 bg-gray-50/50">
                    <div className="bg-primary text-white p-3 rounded-xl shadow-red">
                        <Package size={20} strokeWidth={2} />
                    </div>
                    <div>
                        <h2 className="text-sm font-semibold text-gray-900 uppercase tracking-tight">INVENTORY OVERVIEW</h2>
                        <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest">Total Active Pieces: {products.length}</p>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#FAFAFA] text-gray-900 border-b border-gray-100">
                            <tr>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Preview</th>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Product</th>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Category</th>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Price</th>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Status</th>
                                <th className="px-8 py-4 text-[9px] font-semibold uppercase tracking-widest text-gray-400">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                            {products.map((product) => (
                                <tr key={product.id} className="hover:bg-gray-50/50 transition-colors group">
                                    <td className="px-8 py-4">
                                        <div className="w-10 h-10 rounded-lg overflow-hidden bg-gray-100">
                                            <img src={product.image} alt="" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                                        </div>
                                    </td>
                                    <td className="px-8 py-4 font-semibold text-gray-800 text-xs tracking-tight uppercase">{product.title}</td>
                                    <td className="px-8 py-4">
                                        <span className="text-[9px] font-semibold uppercase tracking-widest text-gray-400 bg-white border border-gray-100 px-2 py-1 rounded">{product.category}</span>
                                    </td>
                                    <td className="px-8 py-4 font-semibold text-gray-900 tracking-tight text-sm">${product.price}</td>
                                    <td className="px-8 py-4">
                                        <span className="text-[9px] font-semibold uppercase tracking-widest text-emerald-500 bg-emerald-50 px-2 py-1 rounded">AVAILABLE</span>
                                    </td>
                                    <td className="px-8 py-4">
                                        <div className="flex gap-3">
                                            <button className="text-gray-300 hover:text-primary transition-colors"><Edit size={14} strokeWidth={2} /></button>
                                            <button className="text-gray-300 hover:text-red-500 transition-colors"><Trash size={14} strokeWidth={2} /></button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminPage;
