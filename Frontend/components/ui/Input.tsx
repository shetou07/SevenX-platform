"use client";
import React from 'react';
import clsx from 'clsx';

export default function Input(props: React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      {...props}
      className={clsx('w-full rounded-md border border-gray-300 bg-white px-3 py-2 focus:ring-2 focus:ring-green-500 outline-none text-gray-700', props.className)}
    />
  );
}
