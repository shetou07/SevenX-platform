import React from 'react';
import api from '@/lib/api';
import Button from '@/components/ui/Button';

async function getJob(id: string) {
  try {
    const res = await api.get(`/jobs/${id}`);
    return res.data.data;
  } catch (e) {
    return null;
  }
}

export default async function JobDetail({ params }: { params: { id: string } }) {
  const job = await getJob(params.id);
  if (!job) return <div className="container py-24">Job not found</div>;
  return (
    <div className="container py-24">
      <header className="mb-6">
        <h1 className="text-4xl font-bold">{job.title}</h1>
        <div className="text-slate-300">{job.company} — {job.location}</div>
      </header>
      <div className="grid md:grid-cols-3 gap-6">
        <main className="md:col-span-2 bg-card p-6 rounded">{job.description}</main>
        <aside className="md:col-span-1 p-4 bg-card rounded">
          <div className="mb-4">Salary: {job.currency} {job.salaryMin} - {job.salaryMax}</div>
          <div className="mt-4">
            <Button as={"a"} className="w-full py-2 text-center" href={`/apply/${job._id}`}>Apply Now</Button>
          </div>
        </aside>
      </div>
    </div>
  );
}
