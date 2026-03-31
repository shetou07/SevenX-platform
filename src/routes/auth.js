const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');
const { authenticateToken } = require('../middleware/authMiddleware');
const { avatarUpload, resumeUpload } = require('../services/fileUpload');
const validate = require('../middleware/validate');
const { registerSchema, loginSchema, updateMeSchema } = require('../validators/authSchemas');

router.post('/register', validate(registerSchema), authController.register);
router.post('/login', validate(loginSchema), authController.login);
router.post('/refresh', authController.refresh);
router.post('/logout', authController.logout);
router.get('/me', authenticateToken, authController.me);
router.patch('/me', authenticateToken, validate(updateMeSchema), authController.updateMe);

router.post('/me/avatar', authenticateToken, avatarUpload.single('avatar'), authController.uploadAvatar);
router.post('/me/resume', authenticateToken, resumeUpload.single('resume'), authController.uploadResume);
router.post('/forgot-password', validate(require('../validators/authSchemas').forgotPasswordSchema), authController.forgotPassword);
router.post('/reset-password', validate(require('../validators/authSchemas').resetPasswordSchema), authController.resetPassword);

module.exports = router;
