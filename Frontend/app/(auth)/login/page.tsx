"use client";
import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Card from '@/components/ui/Card';
import Input from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import { motion } from 'framer-motion';

const schema = z.object({ email: z.string().email(), password: z.string().min(1) });

export default function LoginPage() {
  const { register, handleSubmit } = useForm({ resolver: zodResolver(schema) });
  const onSubmit = (data: any) => {
    console.log('login', data);
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }} className="w-full max-w-md">
        <Card>
          <h2 className="text-2xl font-bold mb-4">Sign in</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Email</label>
              <Input {...register('email')} />
            </div>
            <div>
              <label className="block text-sm mb-1">Password</label>
              <Input type="password" {...register('password')} />
            </div>
            <Button type="submit" className="w-full">Sign in</Button>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
