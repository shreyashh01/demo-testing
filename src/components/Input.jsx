import React, { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Eye, EyeOff } from 'lucide-react';

export const Input = ({ label, error, className, type = "text", ...props }) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === "password";

    const togglePassword = () => {
        setShowPassword(!showPassword);
    };

    return (
        <div className="w-full space-y-1">
            {label && (
                <label className="text-sm font-semibold text-slate-700">
                    {label}
                </label>
            )}
            <div className="relative">
                <input
                    type={isPassword ? (showPassword ? "text" : "password") : type}
                    className={twMerge(
                        clsx(
                            "w-full bg-white border border-slate-300 rounded-md py-2 px-3 transition-all outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-slate-900 pr-10",
                            error && "border-red-500 focus:border-red-500 focus:ring-red-500/10"
                        ),
                        className
                    )}
                    {...props}
                />
                {isPassword && (
                    <button
                        type="button"
                        onClick={togglePassword}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none transition-colors"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                )}
            </div>
            {error && (
                <p className="text-xs text-red-600 mt-1">
                    {error}
                </p>
            )}
        </div>
    );
};
