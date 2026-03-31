import './globals.css';
import React from 'react';

export const metadata = {
  title: 'SevenX Jobs',
  description: 'Premium recruitment platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="light">
      <body>
        <div className="min-h-screen bg-green-50 text-gray-700">
          <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </div>
      </body>
    </html>
  );
}
