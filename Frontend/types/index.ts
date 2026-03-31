export interface User {
  _id: string;
  name: string;
  email: string;
  role: 'candidate' | 'admin';
  avatar?: string;
  headline?: string;
  bio?: string;
  skills?: string[];
  location?: string;
  resumeUrl?: string;
}

export interface Job {
  _id: string;
  title: string;
  company: string;
  description: string;
  requirements?: string[];
  location?: string;
  type?: 'full-time' | 'part-time' | 'contract' | 'remote';
  category?: string;
  salaryMin?: number;
  salaryMax?: number;
  currency?: string;
  tags?: string[];
  status?: 'active' | 'closed' | 'draft';
  applicationCount?: number;
  createdAt?: string;
}

export interface Application {
  _id: string;
  job: Job;
  applicant: User;
  coverLetter?: string;
  resumeUrl?: string;
  portfolioUrl?: string;
  status?: 'pending' | 'reviewed' | 'shortlisted' | 'rejected' | 'hired';
  step?: 1 | 2 | 3;
  createdAt?: string;
}
