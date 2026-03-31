const { z } = require('zod');

const submitApplicationSchema = z.object({
  job: z.string().min(1),
  coverLetter: z.optional(z.string()),
  resumeUrl: z.optional(z.string()),
  portfolioUrl: z.optional(z.string()),
  answers: z.optional(z.array(z.object({ question: z.string(), answer: z.string() }))),
});

const draftApplicationSchema = z.object({
  job: z.string().min(1),
  step: z.number().int().min(1).max(3),
  coverLetter: z.optional(z.string()),
  resumeUrl: z.optional(z.string()),
  portfolioUrl: z.optional(z.string()),
  answers: z.optional(z.array(z.object({ question: z.string(), answer: z.string() }))),
});

const updateStatusSchema = z.object({ status: z.enum(['pending', 'reviewed', 'shortlisted', 'rejected', 'hired', 'withdrawn']) });

module.exports = { submitApplicationSchema, draftApplicationSchema, updateStatusSchema };
