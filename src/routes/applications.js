const express = require('express');
const router = express.Router();
const applicationsController = require('../controllers/applications');
const { authenticateToken, requireRole } = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { submitApplicationSchema, draftApplicationSchema, updateStatusSchema } = require('../validators/applicationSchemas');

router.post('/', authenticateToken, validate(submitApplicationSchema), applicationsController.submitApplication);
router.post('/draft', authenticateToken, validate(draftApplicationSchema), applicationsController.saveDraft);
router.get('/my', authenticateToken, applicationsController.getMyApplications);
router.get('/:id', authenticateToken, applicationsController.getApplication);
router.patch('/:id/withdraw', authenticateToken, applicationsController.withdraw);

// Admin routes
router.get('/job/:jobId', authenticateToken, requireRole('admin'), applicationsController.getByJob);
router.patch('/:id/status', authenticateToken, requireRole('admin'), validate(updateStatusSchema), applicationsController.updateStatus);
router.patch('/:id/notes', authenticateToken, requireRole('admin'), applicationsController.addNotes);

module.exports = router;
