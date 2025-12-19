import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
    const [email, setEmail] = useState('demo@example.com');
    const [password, setPassword] = useState('password');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError('Invalid credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 bg-white">
            <div className="max-w-md w-full space-y-12">
                <div className="text-center">
                    <h2 className="text-sm font-bold tracking-[0.3em] uppercase mb-4">Log In</h2>
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">Please enter your details to access your account</p>
                </div>

                <form className="space-y-10" onSubmit={handleSubmit}>
                    <div className="space-y-8">
                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 text-[12px] focus:outline-none focus:border-black transition-colors"
                                placeholder="name@example.com"
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-[9px] uppercase tracking-widest text-gray-400 font-bold">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full border-b border-gray-100 py-3 text-[12px] focus:outline-none focus:border-black transition-colors"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    {error && (
                        <p className="text-[10px] text-red-500 font-bold uppercase tracking-widest text-center">{error}</p>
                    )}

                    <div className="space-y-6">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-900 transition-all"
                        >
                            {loading ? 'Processing...' : 'Log In'}
                        </button>

                        <div className="flex flex-col items-center gap-4">
                            <button className="text-[10px] text-gray-400 uppercase tracking-widest font-bold hover:text-black">Forgot your password?</button>
                            <div className="flex items-center gap-2 pt-4">
                                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Don't have an account?</span>
                                <button className="text-[10px] text-black uppercase tracking-widest font-bold border-b border-black pb-0.5">Register</button>
                            </div>
                        </div>
                    </div>

                    <p className="text-[9px] text-gray-300 text-center uppercase tracking-widest pt-8">
                        demo: demo@example.com / password
                    </p>
                </form>
            </div>
        </div>
    );
};

export default LoginPage;
