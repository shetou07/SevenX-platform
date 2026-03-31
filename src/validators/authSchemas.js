const { z } = require('zod');

const registerSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  role: z.optional(z.enum(['candidate', 'admin'])),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(1, 'Password is required'),
});

const updateMeSchema = z.object({
  name: z.optional(z.string().min(1)),
  headline: z.optional(z.string()),
  bio: z.optional(z.string()),
  location: z.optional(z.string()),
  skills: z.optional(z.array(z.string())),
});

const forgotPasswordSchema = z.object({ email: z.string().email('Invalid email') });

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

module.exports = { registerSchema, loginSchema, updateMeSchema, forgotPasswordSchema, resetPasswordSchema };


