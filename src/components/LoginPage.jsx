import React, { useState } from 'react';
import { Input } from './Input';
import { useAuth } from '../hooks/useAuth';

export const LoginPage = ({ onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login, loading, error } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await login(email, password);
        if (result) {
            onLoginSuccess();
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-slate-50">
            <div className="w-full max-w-sm bg-white border border-slate-200 rounded-xl shadow-lg p-8">
                <div className="mb-8">
                    <h1 className="text-2xl font-bold text-slate-900 text-center">Login</h1>
                    <p className="text-slate-500 text-center text-sm mt-1">Enter your credentials below</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <Input
                        label="Email"
                        placeholder="admin@example.com"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        autoFocus
                    />

                    <Input
                        label="Password"
                        placeholder="Your password"
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-md p-3 text-red-700 text-sm">
                            {error}
                        </div>
                    )}

                    <button
                        disabled={loading}
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2.5 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Authenticating...' : 'Sign In'}
                    </button>
                </form>
            </div>
        </div>
    );
};
