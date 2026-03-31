const express = require('express');
const router = express.Router();

router.post('/', (req, res) => res.json({ success: true, message: 'Create application - not implemented' }));
router.post('/draft', (req, res) => res.json({ success: true, message: 'Save draft - not implemented' }));

module.exports = router;
