import React from 'react';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
    const { user, logout } = useAuth();

    // Mock order history
    const orders = [
        { id: 'ORD-8821', date: 'Oct 12, 2025', status: 'Delivered', total: 129.00 },
        { id: 'ORD-7742', date: 'Sep 28, 2025', status: 'Processing', total: 85.50 },
    ];

    if (!user) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-sm font-bold tracking-[0.2em] uppercase mb-6">Please sign in to view your profile</h2>
                <Link to="/login" className="link-minimal text-[11px] font-bold uppercase tracking-widest border-b border-black pb-1">
                    Sign In
                </Link>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 py-12 md:py-20">
            <div className="flex justify-between items-end mb-16 border-b border-gray-100 pb-8">
                <div>
                    <h1 className="text-sm font-bold tracking-[0.3em] uppercase mb-2">My Account</h1>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Welcome back, {user.name}</p>
                </div>
                <button
                    onClick={logout}
                    className="text-[10px] font-bold uppercase tracking-widest text-gray-400 hover:text-black transition-colors"
                >
                    Sign Out
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                {/* Personal Info */}
                <div className="lg:col-span-4 space-y-12">
                    <section className="space-y-6">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">Personal Details</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="text-[9px] uppercase tracking-widest text-gray-300 font-bold block mb-1">Email</label>
                                <p className="text-sm font-medium text-black tracking-wide">{user.email}</p>
                            </div>
                            <div>
                                <label className="text-[9px] uppercase tracking-widest text-gray-300 font-bold block mb-1">Full Name</label>
                                <p className="text-sm font-medium text-black tracking-wide">{user.name}</p>
                            </div>
                        </div>
                        <button className="text-[10px] font-bold uppercase tracking-widest text-black border-b border-black pb-0.5">Edit Info</button>
                    </section>

                    <section className="space-y-4 pt-10 border-t border-gray-50">
                        <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">Newsletter</h2>
                        <p className="text-[11px] text-gray-400 leading-relaxed">You are currently subscribed to our weekly arrivals and exclusive drops.</p>
                        <button className="text-[10px] items-center justify-center font-bold uppercase tracking-widest text-gray-400 hover:text-black">Unsubscribe</button>
                    </section>
                </div>

                {/* Order History */}
                <div className="lg:col-span-8 space-y-10">
                    <h2 className="text-[11px] font-bold uppercase tracking-[0.2em] text-black">Recent Orders</h2>
                    <div className="divide-y divide-gray-100 border-t border-gray-100">
                        {orders.map((order) => (
                            <div key={order.id} className="py-8 flex justify-between items-center group cursor-pointer">
                                <div className="space-y-1">
                                    <p className="text-[11px] font-bold uppercase tracking-widest text-black">{order.id}</p>
                                    <p className="text-[10px] text-gray-400 uppercase tracking-widest">{order.date}</p>
                                </div>
                                <div className="text-right space-y-1">
                                    <p className="text-[11px] font-bold text-black">${order.total.toFixed(2)}</p>
                                    <p className={`text-[9px] uppercase tracking-widest font-bold ${order.status === 'Delivered' ? 'text-emerald-500' : 'text-amber-500'}`}>
                                        {order.status}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="text-[10px] font-bold uppercase tracking-widest text-black border-b border-black pb-0.5 mt-4">View All Orders</button>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
