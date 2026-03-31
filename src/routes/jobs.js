const express = require('express');
const router = express.Router();

router.get('/', (req, res) => res.json({ success: true, message: 'Jobs list - not implemented' }));
router.get('/:id', (req, res) => res.json({ success: true, message: 'Job detail - not implemented' }));

module.exports = router;
