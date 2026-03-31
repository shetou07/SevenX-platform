"use client";
import React, { useState } from 'react';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import Card from '@/components/ui/Card';

export default function JobFilters({ onSearch }: { onSearch?: (q: string) => void }) {
  const [q, setQ] = useState('');
  return (
    <Card>
      <div>
        <label className="block text-sm mb-1">Search</label>
        <Input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && onSearch?.(q)} placeholder="Search jobs" />
        <div className="mt-3 flex gap-2">
          <Button onClick={() => onSearch?.(q)}>Search</Button>
          <Button onClick={() => { setQ(''); onSearch?.(''); }} className="bg-transparent text-slate-300 border border-surface/20">Clear</Button>
        </div>
      </div>

      <hr className="my-4 border-surface/20" />
      <div className="text-sm text-slate-300">Filters</div>
      <div className="mt-2 space-y-2 text-sm">
        <label className="flex items-center gap-2"><Input type="checkbox" className="w-4 h-4 p-0" /> Full-time</label>
        <label className="flex items-center gap-2"><Input type="checkbox" className="w-4 h-4 p-0" /> Part-time</label>
        <label className="flex items-center gap-2"><Input type="checkbox" className="w-4 h-4 p-0" /> Remote</label>
      </div>
    </Card>
  );
}
