const express = require('express');
const router = express.Router();
const jobsController = require('../controllers/jobs');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { createJobSchema, updateJobSchema } = require('../validators/jobSchemas');

router.get('/', jobsController.listJobs);
router.get('/categories', jobsController.categories);
router.get('/:id', jobsController.getJob);

router.post('/', authenticateToken, requireRole('admin'), validate(createJobSchema), jobsController.createJob);
router.patch('/:id', authenticateToken, requireRole('admin'), validate(updateJobSchema), jobsController.updateJob);
router.delete('/:id', authenticateToken, requireRole('admin'), jobsController.deleteJob);

module.exports = router;
