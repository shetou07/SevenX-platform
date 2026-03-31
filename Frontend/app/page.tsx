import Link from 'next/link';
import React from 'react';

export default function Home() {
  return (
    <main className="container py-20">
      <section className="grid gap-8">
        <div className="rounded-2xl p-12 bg-[linear-gradient(135deg,#07102a,rgba(99,102,241,0.06))]">
          <h1 className="text-5xl font-bold">Find your next great role</h1>
          <p className="mt-4 text-lg text-slate-300">Search top companies and land your dream job.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/jobs" className="px-5 py-3 bg-brand-500 rounded hover:shadow-lg">Browse Jobs</Link>
            <Link href="/admin" className="px-5 py-3 border rounded">Post a Job</Link>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-semibold mb-4">Featured Jobs</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-6 bg-surface card rounded">Job placeholder</div>
            <div className="p-6 bg-surface card rounded">Job placeholder</div>
            <div className="p-6 bg-surface card rounded">Job placeholder</div>
          </div>
        </section>
      </section>
    </main>
  );
}
