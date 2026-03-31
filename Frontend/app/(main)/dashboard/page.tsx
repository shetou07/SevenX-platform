"use client";
import React, { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function DashboardPage() {
  const [apps, setApps] = useState<any[]>([]);

  useEffect(() => {
    let mounted = true;
    api.get('/applications/my').then((r) => { if (mounted) setApps(r.data.data || []); }).catch(() => {}).finally(() => {});
    return () => { mounted = false; };
  }, []);

  return (
    <div className="container py-24">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <div className="grid md:grid-cols-3 gap-6">
        <section className="md:col-span-2">
          <h2 className="text-xl mb-4">My Applications</h2>
          <div className="space-y-3">
            {apps.length === 0 && <div className="p-4 bg-card rounded">You have no applications yet.</div>}
            {apps.map(a => (
              <div key={a._id} className="p-4 bg-card rounded flex justify-between">
                <div>
                  <div className="font-semibold">{a.job?.title}</div>
                  <div className="text-sm text-slate-300">{a.job?.company}</div>
                </div>
                <div className="text-sm">{a.status}</div>
              </div>
            ))}
          </div>
        </section>
        <aside>
          <h2 className="text-xl mb-4">Recommended</h2>
          <div className="space-y-3">
            <div className="p-4 bg-card rounded">Recommendation 1</div>
            <div className="p-4 bg-card rounded">Recommendation 2</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
