"use client";
import React from 'react';
import clsx from 'clsx';

export default function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={clsx(
        'rounded-2xl p-6 bg-white border border-gray-200 shadow-sm hover:border-green-300 hover:shadow-md',
        className
      )}
    >
      {children}
    </div>
  );
}
