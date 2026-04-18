import React from 'react';
import { twMerge } from 'tailwind-merge';

export function Badge({ children, type = 'default', className }) {
  const types = {
    default: 'bg-gray-100 text-gray-700',
    high: 'bg-red-50 text-red-500',
    medium: 'bg-yellow-50 text-yellow-600',
    low: 'bg-green-50 text-green-600',
    solved: 'bg-green-100 text-green-700',
    open: 'bg-blue-100 text-blue-700',
    teal: 'bg-teal-100 text-teal-700',
  };

  return (
    <span className={twMerge(
      'px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap',
      types[type] || types.default,
      className
    )}>
      {children}
    </span>
  );
}
