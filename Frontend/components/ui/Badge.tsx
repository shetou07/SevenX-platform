"use client";
import React from 'react';
import clsx from 'clsx';

export default function Badge({ children, variant = 'default' }: { children: React.ReactNode; variant?: 'default' | 'success' | 'amber' | 'muted' }) {
  const base = 'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono';
  const cls = clsx(base, {
    'bg-green-100 text-green-700': variant === 'default',
    'bg-green-100 text-green-700': variant === 'success',
    'bg-amber-100 text-amber-700': variant === 'amber',
    'bg-gray-100 text-gray-600': variant === 'muted',
  });
  return <span className={cls}>{children}</span>;
}
