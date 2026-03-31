"use client";
import React, { useEffect, useState } from 'react';
import api from '@/lib/api';

export default function AdminHome() {
  const [stats, setStats] = useState<any>(null);
  useEffect(() => {
    api.get('/admin/stats').then(r => setStats(r.data)).catch(() => {});
  }, []);

  return (
    <div className="container py-24">
      <h1 className="text-3xl font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="p-4 bg-card rounded">Total Jobs<br />{stats?.totalJobs ?? '—'}</div>
        <div className="p-4 bg-card rounded">Active Jobs<br />{stats?.activeJobs ?? '—'}</div>
        <div className="p-4 bg-card rounded">Applications<br />{stats?.totalApplications ?? '—'}</div>
        <div className="p-4 bg-card rounded">Candidates<br />{stats?.totalCandidates ?? '—'}</div>
      </div>

      <section>
        <h2 className="text-xl mb-4">Recent Activity</h2>
        <div className="space-y-2">
          {(stats?.recentActivity || []).map((r: any, i: number) => (
            <div key={i} className="p-3 bg-card rounded">{r.applicantName} applied to {r.jobTitle}</div>
          ))}
        </div>
      </section>
    </div>
  );
}
