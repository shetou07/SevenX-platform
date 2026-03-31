"use client";
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import api from '@/lib/api';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';

type FormState = {
  name?: string;
  email?: string;
  phone?: string;
  location?: string;
  linkedIn?: string;
  coverLetter?: string;
  portfolioUrl?: string;
  resumeFileName?: string;
};

export default function ApplyPage({ params }: { params: { jobId: string } }) {
  const { jobId } = params;
  const [step, setStep] = useState(1);
  const [state, setState] = useState<FormState>(() => {
    try { return JSON.parse(localStorage.getItem(`apply:${jobId}`) || '{}'); } catch { return {}; }
  });
  const router = useRouter();

  useEffect(() => { localStorage.setItem(`apply:${jobId}`, JSON.stringify(state)); }, [state, jobId]);

  function update(ch: Partial<FormState>) { setState(s => ({ ...s, ...ch })); }

  async function submit() {
    // call API to submit application
    try {
      await api.post('/applications', { job: jobId, ...state });
      localStorage.removeItem(`apply:${jobId}`);
      router.push('/dashboard');
    } catch (e) { console.error(e); }
  }

  return (
    <div className="container py-24">
      <h2 className="text-2xl font-bold mb-4">Apply — Step {step} of 3</h2>
      <div className="bg-card p-6 rounded">
        {step === 1 && (
          <div className="space-y-3">
            <Input placeholder="Full name" value={state.name || ''} onChange={e => update({ name: e.target.value })} />
            <Input placeholder="Email" value={state.email || ''} onChange={e => update({ email: e.target.value })} />
            <Input placeholder="Phone" value={state.phone || ''} onChange={e => update({ phone: e.target.value })} />
            <div className="flex gap-2 justify-end">
              <Button onClick={() => setStep(2)}>Next</Button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <textarea placeholder="Cover letter" value={state.coverLetter || ''} onChange={e => update({ coverLetter: e.target.value })} className="w-full p-3 rounded bg-surface/60 h-32" />
            <Input placeholder="Portfolio URL" value={state.portfolioUrl || ''} onChange={e => update({ portfolioUrl: e.target.value })} />
            <div>
              <label className="block mb-1">Upload resume (PDF)</label>
              <Input type="file" accept="application/pdf" onChange={e => update({ resumeFileName: e.target.files?.[0]?.name })} />
              {state.resumeFileName && <div className="mt-2 text-sm">{state.resumeFileName}</div>}
            </div>
            <div className="flex gap-2 justify-between">
              <Button className="bg-transparent text-slate-300 border" onClick={() => setStep(1)}>Back</Button>
              <Button onClick={() => setStep(3)}>Next</Button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <h3 className="font-semibold">Review</h3>
            <div className="text-sm">Name: {state.name}</div>
            <div className="text-sm">Email: {state.email}</div>
            <div className="text-sm">Phone: {state.phone}</div>
            <div className="text-sm">Resume: {state.resumeFileName}</div>
            <div className="flex gap-2 justify-between mt-4">
              <Button className="bg-transparent text-slate-300 border" onClick={() => setStep(2)}>Edit</Button>
              <Button className="bg-brand-500" onClick={submit}>Submit application</Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
