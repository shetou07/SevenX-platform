const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, text: true },
    company: { type: String, required: true, text: true },
    description: { type: String, required: true, text: true },
    requirements: [{ type: String }],
    location: { type: String },
    type: { type: String, enum: ['full-time', 'part-time', 'contract', 'remote'], default: 'full-time' },
    category: { type: String },
    salaryMin: { type: Number },
    salaryMax: { type: Number },
    currency: { type: String, default: 'USD' },
    tags: [{ type: String }],
    status: { type: String, enum: ['active', 'closed', 'draft'], default: 'draft' },
    postedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    applicationCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// text index for search
jobSchema.index({ title: 'text', description: 'text', company: 'text' });

module.exports = mongoose.model('Job', jobSchema);
