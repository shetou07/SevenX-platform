"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

const schema = z
  .object({
    name: z.string().min(1),
    email: z.string().email(),
    password: z.string().min(6),
    confirm: z.string().min(6),
    role: z.enum(['candidate', 'admin']).default('candidate'),
  })
  .refine((d) => d.password === d.confirm, { message: 'Passwords must match', path: ['confirm'] });

export default function RegisterPage() {
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });
  const onSubmit = (data: any) => {
    console.log('register', data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="w-full max-w-md">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Create account</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <Input {...register('name')} placeholder="Name" />
            <Input {...register('email')} placeholder="Email" />
            <Input type="password" {...register('password')} placeholder="Password" />
            <Input type="password" {...register('confirm')} placeholder="Confirm password" />
            <div className="flex items-center gap-3">
              <label className="text-sm">Role</label>
              <select {...register('role')} className="p-2 bg-surface/60 rounded">
                <option value="candidate">Candidate</option>
                <option value="admin">Admin</option>
              </select>
            </div>
            <Button type="submit" className="w-full">Create account</Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
