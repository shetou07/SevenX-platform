"use client";
import React, { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AdminJobs() {
  const [jobs, setJobs] = useState<any[]>([]);
  useEffect(() => { api.get('/admin/jobs').then(r => setJobs(r.data.data || [])).catch(() => {}); }, []);

  return (
    <div className="container py-24">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Manage Jobs</h1>
        <a href="/admin/jobs/new" className="px-4 py-2 bg-brand-500 rounded">New Job</a>
      </div>
      <div className="space-y-2">
        {jobs.map(j => (
          <div key={j._id} className="p-3 bg-card rounded flex justify-between">
            <div>
              <div className="font-semibold">{j.title}</div>
              <div className="text-sm text-slate-300">{j.company}</div>
            </div>
            <div className="flex items-center gap-2">
              <a href={`/admin/jobs/${j._id}/edit`} className="px-3 py-1 border rounded">Edit</a>
              <button className="px-3 py-1 border rounded">Archive</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
