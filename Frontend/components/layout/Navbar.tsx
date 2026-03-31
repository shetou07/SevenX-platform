import Link from 'next/link';
import React from 'react';
import Button from '@/components/ui/Button';
import ThemeToggle from '@/components/layout/ThemeToggle';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -10, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.35 }}
      className="w-full py-4 border-b border-gray-100 bg-white fixed top-0 z-40"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <Link href="/" className="font-bold text-lg text-gray-900">
          SevenX
        </Link>
        <div className="flex items-center gap-4">
          <ThemeToggle />
          <Link href="/jobs" className="text-gray-700">Jobs</Link>
          <Link href="/about" className="text-gray-700">About</Link>
          <Link href="/login"><Button className="px-3 py-1">Login</Button></Link>
        </div>
      </div>
    </motion.nav>
  );
}
