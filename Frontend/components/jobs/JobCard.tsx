import React from 'react';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

export interface JobCardProps {
  id: string;
  title: string;
  company: string;
  location?: string;
  type?: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  postedAt?: string;
}

export default function JobCard({ title, company, location, type, salaryMin, salaryMax, postedAt }: JobCardProps) {
  return (
    <motion.article whileHover={{ y: -4, boxShadow: '0 8px 30px rgba(99,102,241,0.12)' }} className="transition">
      <Card className="border-l-4 border-brand-500">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold">{title}</h3>
            <div className="text-sm text-slate-300">{company} • {location}</div>
          </div>
          <div className="text-sm text-slate-400">{postedAt}</div>
        </div>
        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-2"><Badge>{type}</Badge></div>
          <div className="text-sm font-mono">{currency} {salaryMin} - {salaryMax}</div>
        </div>
        <div className="mt-4 flex justify-end">
          <Button as={"a"} className="px-3 py-1">Apply Now</Button>
        </div>
      </Card>
    </motion.article>
  );
}
