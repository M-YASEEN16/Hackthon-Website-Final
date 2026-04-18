import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function Button({ children, variant = 'primary', className, ...props }) {
  const variants = {
    primary: 'bg-[#0D9488] hover:bg-[#0F766E] text-white',
    outline: 'border-2 border-[#1C2B2B] text-[#1C2B2B] hover:bg-[#1C2B2B] hover:text-white',
    ghost: 'text-[#6B7280] hover:text-[#111827] hover:bg-gray-100',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };

  return (
    <button
      className={twMerge(
        'px-6 py-2.5 rounded-full transition-all font-medium inline-flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}
