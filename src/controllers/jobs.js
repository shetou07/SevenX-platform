const Job = require('../models/Job');
const asyncHandler = require('../middleware/asyncHandler');
const paginate = require('../utils/paginate');

exports.listJobs = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = Math.min(parseInt(req.query.limit) || 10, 100);
  const search = req.query.search;
  const filters = {};

  // status: only admins can query any status
  if (req.query.status && req.user && req.user.role === 'admin') {
    filters.status = req.query.status;
  } else {
    filters.status = 'active';
  }

  if (req.query.category) filters.category = req.query.category;
  if (req.query.type) filters.type = req.query.type;
  if (req.query.location) filters.location = req.query.location;
  if (req.query.tags) filters.tags = { $all: Array.isArray(req.query.tags) ? req.query.tags : req.query.tags.split(',') };
  if (req.query.salaryMin) filters.salaryMin = { $gte: Number(req.query.salaryMin) };
  if (req.query.salaryMax) filters.salaryMax = { $lte: Number(req.query.salaryMax) };

  let query = Job.find(filters);
  let totalQuery = Job.countDocuments(filters);

  if (search) {
    query = Job.find({ $text: { $search: search }, ...filters }, { score: { $meta: 'textScore' } });
    query = query.sort({ score: { $meta: 'textScore' }, createdAt: -1 });
    totalQuery = Job.countDocuments({ $text: { $search: search }, ...filters });
  } else {
    query = query.sort({ createdAt: -1 });
  }

  const total = await totalQuery;
  const totalPages = Math.ceil(total / limit) || 1;

  paginate(query, page, limit);
  const data = await query.lean();

  res.json({ success: true, data: { data, total, page, totalPages } });
});

exports.getJob = asyncHandler(async (req, res) => {
  const job = await Job.findById(req.params.id).populate('postedBy', 'name company');
  if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
  res.json({ success: true, data: job });
});

exports.createJob = asyncHandler(async (req, res) => {
  const payload = { ...req.body, postedBy: req.user._id };
  const job = await Job.create(payload);
  res.status(201).json({ success: true, data: job });
});

exports.updateJob = asyncHandler(async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
  res.json({ success: true, data: job });
});

exports.deleteJob = asyncHandler(async (req, res) => {
  // soft delete: mark closed
  const job = await Job.findByIdAndUpdate(req.params.id, { status: 'closed' }, { new: true });
  if (!job) return res.status(404).json({ success: false, message: 'Job not found' });
  res.json({ success: true, data: job });
});

exports.categories = asyncHandler(async (req, res) => {
  const categories = await Job.distinct('category', { category: { $ne: null } });
  res.json({ success: true, data: categories });
});
