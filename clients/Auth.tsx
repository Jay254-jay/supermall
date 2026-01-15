
import React, { useState } from 'react';
import { User } from './types';

export const AuthForms = ({ 
    view, 
    onChangeView, 
    onLoginSuccess 
}: { 
    view: 'login' | 'signup' | 'admin-login'; 
    onChangeView: (v: 'login' | 'signup' | 'admin-login') => void;
    onLoginSuccess: (user: User) => void;
}) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        setLoading(false);

        if (view === 'login') {
            onLoginSuccess({ name: 'Jane Doe', email, role: 'customer' });
        } else if (view === 'admin-login') {
            if (email === 'sam@gmail.com' && password === 'admin') {
                 onLoginSuccess({ name: 'Sam Admin', email, role: 'admin' });
            } else {
                alert('Invalid admin credentials. Please try again.');
            }
        } else {
             onLoginSuccess({ name, email, role: 'customer' });
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8 animate-fadeIn">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mb-4 text-orange-600">
                         {view === 'admin-login' ? <i className="fa-solid fa-user-shield text-xl"></i> : <i className="fa-solid fa-user text-xl"></i>}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-800">
                        {view === 'login' && 'Customer Sign In'}
                        {view === 'signup' && 'Create Account'}
                        {view === 'admin-login' && 'Admin Portal'}
                    </h2>
                    <p className="text-gray-500 text-sm mt-1">
                        {view === 'admin-login' ? 'Authorized personnel only.' : 'Welcome back to ShopMall'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    {view === 'signup' && (
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1">Full Name</label>
                            <input 
                                type="text" 
                                required 
                                className="w-full border border-gray-300 rounded-lg p-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all"
                                placeholder="John Doe"
                                value={name}
                                onChange={e => setName(e.target.value)}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Email Address</label>
                        <input 
                            type="email" 
                            required 
                            className="w-full border border-gray-300 rounded-lg p-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all"
                            placeholder="you@example.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-1">Password</label>
                        <input 
                            type="password" 
                            required 
                            className="w-full border border-gray-300 rounded-lg p-3 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all"
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md flex items-center justify-center gap-2"
                    >
                        {loading && <i className="fa-solid fa-circle-notch fa-spin"></i>}
                        {view === 'login' ? 'Sign In' : view === 'signup' ? 'Create Account' : 'Access Dashboard'}
                    </button>
                </form>

                <div className="mt-6 border-t pt-6 text-center text-sm text-gray-600">
                    {view === 'login' && (
                        <>
                            <p className="mb-2">New to ShopMall? <button onClick={() => onChangeView('signup')} className="text-orange-600 font-bold hover:underline">Create an account</button></p>
                            <button onClick={() => onChangeView('admin-login')} className="text-gray-400 hover:text-gray-600 text-xs">Admin Access</button>
                        </>
                    )}
                    {view === 'signup' && (
                        <p>Already have an account? <button onClick={() => onChangeView('login')} className="text-orange-600 font-bold hover:underline">Sign in</button></p>
                    )}
                    {view === 'admin-login' && (
                        <button onClick={() => onChangeView('login')} className="text-gray-500 hover:text-gray-800 font-medium"> <i className="fa-solid fa-arrow-left mr-1"></i> Back to Customer Login</button>
                    )}
                </div>
            </div>
        </div>
    );
};