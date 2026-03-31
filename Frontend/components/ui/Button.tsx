"use client";
import React from 'react';
import clsx from 'clsx';

export default function Button({ children, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { className?: string }) {
  return (
    <button
      {...props}
      className={clsx(
        'inline-flex items-center justify-center rounded-lg px-4 py-2 h-11 min-h-[44px] text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2',
        'bg-green-500 hover:bg-green-600 text-white shadow-sm',
        className
      )}
    >
      {children}
    </button>
  );
}
