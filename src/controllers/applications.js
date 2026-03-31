const Application = require('../models/Application');
const Job = require('../models/Job');
const asyncHandler = require('../middleware/asyncHandler');

exports.submitApplication = asyncHandler(async (req, res) => {
  const applicant = req.user._id;
  const { job } = req.body;

  const existing = await Application.findOne({ job, applicant });
  if (existing && existing.step === 3) {
    return res.status(409).json({ success: false, message: 'Application already submitted' });
  }

  if (existing) {
    Object.assign(existing, req.body);
    existing.step = 3;
    existing.status = 'pending';
    await existing.save();
    return res.status(200).json({ success: true, data: existing });
  }

  const app = await Application.create({ ...req.body, applicant, status: 'pending', step: 3 });
  // increment applicationCount on job
  await Job.findByIdAndUpdate(job, { $inc: { applicationCount: 1 } });
  res.status(201).json({ success: true, data: app });
});

exports.saveDraft = asyncHandler(async (req, res) => {
  const applicant = req.user._id;
  const { job, step, ...rest } = req.body;
  if (!job) return res.status(400).json({ success: false, message: 'job is required' });
  const updated = await Application.findOneAndUpdate(
    { job, applicant },
    { $set: { ...rest, step } , $setOnInsert: { job, applicant, status: 'pending' } },
    { upsert: true, new: true }
  );
  res.json({ success: true, data: updated });
});

exports.getMyApplications = asyncHandler(async (req, res) => {
  const apps = await Application.find({ applicant: req.user._id }).populate('job');
  res.json({ success: true, data: apps });
});

exports.getApplication = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id).populate('job applicant', 'name email');
  if (!app) return res.status(404).json({ success: false, message: 'Not found' });
  if (req.user.role !== 'admin' && app.applicant.toString() !== req.user._id.toString()) {
    return res.status(403).json({ success: false, message: 'Forbidden' });
  }
  res.json({ success: true, data: app });
});

exports.withdraw = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id);
  if (!app) return res.status(404).json({ success: false, message: 'Not found' });
  if (app.applicant.toString() !== req.user._id.toString()) return res.status(403).json({ success: false, message: 'Forbidden' });
  app.status = 'withdrawn';
  await app.save();
  res.json({ success: true, data: app });
});

exports.getByJob = asyncHandler(async (req, res) => {
  const jobId = req.params.jobId;
  const apps = await Application.find({ job: jobId }).populate('applicant', 'name email');
  res.json({ success: true, data: apps });
});

exports.updateStatus = asyncHandler(async (req, res) => {
  const app = await Application.findById(req.params.id);
  if (!app) return res.status(404).json({ success: false, message: 'Not found' });
  const { status } = req.body;
  app.status = status;
  await app.save();
  res.json({ success: true, data: app });
});

exports.addNotes = asyncHandler(async (req, res) => {
  const app = await Application.findByIdAndUpdate(req.params.id, { $set: { notes: req.body.notes } }, { new: true });
  if (!app) return res.status(404).json({ success: false, message: 'Not found' });
  res.json({ success: true, data: app });
});
