const { z } = require('zod');

const createJobSchema = z.object({
  title: z.string().min(1),
  company: z.string().min(1),
  description: z.string().min(1),
  requirements: z.optional(z.array(z.string())),
  location: z.optional(z.string()),
  type: z.optional(z.enum(['full-time', 'part-time', 'contract', 'remote'])),
  category: z.optional(z.string()),
  salaryMin: z.optional(z.number()),
  salaryMax: z.optional(z.number()),
  currency: z.optional(z.string()),
  tags: z.optional(z.array(z.string())),
  status: z.optional(z.enum(['active', 'closed', 'draft'])),
});

const updateJobSchema = createJobSchema.partial();

module.exports = { createJobSchema, updateJobSchema };
