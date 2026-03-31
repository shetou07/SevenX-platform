"use client";
import React, { useEffect, useState } from 'react';
import api from '@/lib/api';
import JobCard from '@/components/jobs/JobCard';
import JobFilters from '@/components/jobs/JobFilters';

export default function JobsPage() {
  const [jobs, setJobs] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const res = await api.get('/jobs', { params: { search: query } });
        if (mounted) setJobs(res.data.data?.data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    const t = setTimeout(load, 300);
    return () => {
      mounted = false;
      clearTimeout(t);
    };
  }, [query]);

  return (
    <div className="container py-24">
      <div className="grid md:grid-cols-4 gap-6">
        <aside className="md:col-span-1">
          <JobFilters onSearch={(q: string) => setQuery(q)} />
        </aside>
        <main className="md:col-span-3">
          <h1 className="text-3xl font-bold mb-6">Jobs</h1>
          {loading && <div>Loading...</div>}
          {!loading && jobs.length === 0 && <div className="p-8 bg-card rounded">No jobs found</div>}
          <div className="grid gap-4">
            {jobs.map((j) => (
              <JobCard key={j._id} id={j._id} title={j.title} company={j.company} location={j.location} type={j.type} salaryMin={j.salaryMin} salaryMax={j.salaryMax} currency={j.currency} postedAt={new Date(j.createdAt).toLocaleDateString()} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
