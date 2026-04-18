import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility for merging tailwind classes safely
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

/**
 * Premium Button Component
 */
export const Button = ({ className, variant = 'primary', size = 'md', children, ...props }) => {
  const variants = {
    primary: 'bg-[#1A1A1A] text-white hover:bg-[#333333] shadow-sm',
    secondary: 'bg-[#F5F5F5] text-[#1A1A1A] hover:bg-[#EAEAEA] border border-[#E5E5E5]',
    outline: 'bg-transparent border border-[#E5E5E5] text-[#1A1A1A] hover:bg-[#F5F5F5]',
    ghost: 'bg-transparent text-[#1A1A1A] hover:bg-[#F5F5F5]',
    danger: 'bg-red-500 text-white hover:bg-red-600',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <button
      className={cn(
        'inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none',
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

/**
 * Premium Input Component
 */
export const Input = ({ className, label, error, ...props }) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="text-xs font-semibold text-[#1A1A1A] uppercase tracking-wider">{label}</label>}
      <input
        className={cn(
          'w-full px-4 py-2 bg-white border border-[#E5E5E5] rounded-xl text-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#1A1A1A]/5 focus:border-[#1A1A1A] placeholder:text-gray-400',
          error && 'border-red-500 focus:ring-red-500/5 focus:border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="text-xs text-red-500">{error}</p>}
    </div>
  );
};

/**
 * Premium Card Component
 */
export const Card = ({ className, children, ...props }) => {
  return (
    <div 
      className={cn(
        'bg-white border border-[#E5E5E5] rounded-2xl shadow-[0_2px_10px_-3px_rgba(0,0,0,0.07)] overflow-hidden',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Premium Badge Component
 */
export const Badge = ({ className, children, variant = 'neutral' }) => {
  const variants = {
    neutral: 'bg-[#F5F5F5] text-[#666666]',
    success: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
    warning: 'bg-amber-50 text-amber-700 border border-amber-100',
    danger: 'bg-red-50 text-red-700 border border-red-100',
    info: 'bg-blue-50 text-blue-700 border border-blue-100',
  };

  return (
    <span className={cn('px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-tight', variants[variant], className)}>
      {children}
    </span>
  );
};
