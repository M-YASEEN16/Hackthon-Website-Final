import React from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
  return twMerge(clsx(inputs));
}

export const Card = ({ children, className, variant = 'cream' }) => (
  <div className={cn(
    "p-8",
    variant === 'cream' ? "bg-[#F9F6F1] rounded-[2.5rem]" : "bg-[#1C2B2B] text-white rounded-[2.5rem]",
    className
  )}>
    {children}
  </div>
);

export const Button = ({ children, onClick, variant = 'primary', className, type = 'button' }) => {
  const variants = {
    primary: "bg-[#0D9488] text-white hover:bg-[#0F766E]",
    outline: "bg-white border border-gray-100 text-gray-900 hover:border-gray-200",
    dark: "bg-[#1C2B2B] text-white hover:bg-black",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      className={cn(
        "px-8 py-4 rounded-[2rem] text-sm font-bold transition-all duration-200 active:scale-95 disabled:opacity-50",
        variants[variant],
        className
      )}
    >
      {children}
    </button>
  );
};

export const Badge = ({ children, className, type = 'teal' }) => {
  const types = {
    teal: "bg-[#E6F5F2] text-[#0D9488]",
    dark: "bg-[#1C2B2B] text-white",
    outline: "border border-gray-100 text-gray-400",
  };

  return (
    <span className={cn(
      "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
      types[type],
      className
    )}>
      {children}
    </span>
  );
};

export const Input = ({ label, placeholder, value, onChange, type = 'text', disabled }) => (
  <div className="space-y-2 w-full">
    {label && <label className="block text-xs font-semibold text-teal-600 uppercase tracking-widest">{label}</label>}
    <input
      type={type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      className="w-full px-6 py-4 rounded-2xl bg-white border-transparent focus:border-teal-500/20 focus:ring-4 focus:ring-teal-500/5 outline-none transition-all text-sm placeholder:text-gray-300 disabled:bg-gray-50"
    />
  </div>
);

export const TextArea = ({ label, placeholder, value, onChange }) => (
  <div className="space-y-2 w-full">
    {label && <label className="block text-xs font-semibold text-teal-600 uppercase tracking-widest">{label}</label>}
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={4}
      className="w-full px-6 py-4 rounded-2xl bg-white border-transparent focus:border-teal-500/20 focus:ring-4 focus:ring-teal-500/5 outline-none transition-all text-sm placeholder:text-gray-300 min-h-[120px]"
    />
  </div>
);

export const Avatar = ({ name, size = 'md', className }) => {
  const initials = name?.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2) || 'H';
  const sizes = {
    sm: "w-8 h-8 text-[10px]",
    md: "w-12 h-12 text-sm",
    lg: "w-16 h-16 text-lg",
  };

  return (
    <div className={cn(
      "rounded-2xl bg-[#CCFBF1] text-[#0D9488] font-black flex items-center justify-center shrink-0",
      sizes[size],
      className
    )}>
      {initials}
    </div>
  );
};
