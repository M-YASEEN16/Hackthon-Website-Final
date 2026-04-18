import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Input({ label, error, className, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold text-teal-600 uppercase tracking-widest mb-1.5">
          {label}
        </label>
      )}
      <input
        className={twMerge(
          'w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-gray-400 text-sm',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export function TextArea({ label, error, className, ...props }) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-semibold text-teal-600 uppercase tracking-widest mb-1.5">
          {label}
        </label>
      )}
      <textarea
        className={twMerge(
          'w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 outline-none transition-all placeholder:text-gray-400 text-sm min-h-[120px]',
          error && 'border-red-500',
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
