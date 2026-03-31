const mongoose = require('mongoose');

const answerSchema = new mongoose.Schema({ question: String, answer: String }, { _id: false });

const applicationSchema = new mongoose.Schema(
  {
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job', required: true },
    applicant: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    coverLetter: { type: String },
    resumeUrl: { type: String },
    portfolioUrl: { type: String },
    answers: [answerSchema],
    status: { type: String, enum: ['pending', 'reviewed', 'shortlisted', 'rejected', 'hired', 'withdrawn'], default: 'pending' },
    step: { type: Number, enum: [1, 2, 3], default: 1 },
    notes: { type: String },
  },
  { timestamps: true }
);

applicationSchema.index({ job: 1, applicant: 1 }, { unique: true });

module.exports = mongoose.model('Application', applicationSchema);
