import React from 'react';
import { cn } from './Button'; // Reusing cn utility

const Input = React.forwardRef(({ className, type, label, error, ...props }, ref) => {
    return (
        <div className="w-full">
            {label && (
                <label className="block text-[10px] font-semibold text-gray-400 mb-1.5 uppercase tracking-widest">
                    {label}
                </label>
            )}
            <input
                type={type}
                className={cn(
                    "flex h-11 w-full rounded-xl border border-secondary bg-white px-4 py-2 text-xs font-medium placeholder:text-gray-300 focus-visible:outline-none focus:border-primary/20 disabled:cursor-not-allowed disabled:opacity-50 transition-all duration-300",
                    error && "border-primary",
                    className
                )}
                ref={ref}
                {...props}
            />
            {error && (
                <p className="text-sm text-red-500 mt-1">{error}</p>
            )}
        </div>
    );
});

Input.displayName = "Input";

export default Input;
