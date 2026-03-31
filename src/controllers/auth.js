const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');
const User = require('../models/User');
const { uploadStream } = require('../services/fileUpload');
const { sendEmail } = require('../services/emailService');

const SALT_ROUNDS = 12;

function signAccessToken(user) {
  return jwt.sign({ sub: user._id.toString(), role: user.role }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '20m' });
}

function signRefreshToken(user) {
  return jwt.sign({ sub: user._id.toString() }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '7d' });
}

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const hash = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await User.create({ name, email, passwordHash: hash, role: role || 'candidate' });
    res.status(201).json({ success: true, data: { id: user._id, email: user.email } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select('+passwordHash +refreshToken');
    if (!user) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) return res.status(401).json({ success: false, message: 'Invalid credentials' });
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    // store hashed refresh token
    const hashed = await bcrypt.hash(refreshToken, SALT_ROUNDS);
    user.refreshToken = hashed;
    await user.save();
    res.json({ success: true, data: { accessToken, refreshToken } });
  } catch (err) {
    next(err);
  }
};

exports.refresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ success: false, message: 'No token' });
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(payload.sub).select('+refreshToken');
    if (!user) return res.status(401).json({ success: false, message: 'Invalid token' });
    const match = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!match) return res.status(401).json({ success: false, message: 'Invalid token' });
    // rotate refresh token
    const newAccess = signAccessToken(user);
    const newRefresh = signRefreshToken(user);
    user.refreshToken = await bcrypt.hash(newRefresh, SALT_ROUNDS);
    await user.save();
    res.json({ success: true, data: { accessToken: newAccess, refreshToken: newRefresh } });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(400).json({ success: false, message: 'No token' });
    const payload = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(payload.sub).select('+refreshToken');
    if (user) {
      const match = await bcrypt.compare(refreshToken, user.refreshToken);
      if (match) {
        user.refreshToken = undefined;
        await user.save();
      }
    }
    res.json({ success: true, message: 'Logged out' });
  } catch (err) {
    next(err);
  }
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      // do not reveal whether user exists
      return res.json({ success: true, message: 'If an account with that email exists, a reset link was sent.' });
    }
    const token = crypto.randomBytes(32).toString('hex');
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    user.resetPasswordToken = hashed;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL || ''}/reset-password?token=${token}`;
    const text = `Reset your password by visiting: ${resetUrl}`;
    await sendEmail(user.email, 'Password reset', text, `<p>${text}</p>`);
    res.json({ success: true, message: 'If an account with that email exists, a reset link was sent.' });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { token, password } = req.body;
    const hashed = crypto.createHash('sha256').update(token).digest('hex');
    const user = await User.findOne({ resetPasswordToken: hashed, resetPasswordExpires: { $gt: Date.now() } }).select('+passwordHash +refreshToken');
    if (!user) return res.status(400).json({ success: false, message: 'Invalid or expired token' });
    const pwHash = await bcrypt.hash(password, SALT_ROUNDS);
    user.passwordHash = pwHash;
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    // invalidate existing refresh tokens
    user.refreshToken = undefined;
    await user.save();
    // Optionally issue new tokens after reset
    const accessToken = signAccessToken(user);
    const refreshToken = signRefreshToken(user);
    user.refreshToken = await bcrypt.hash(refreshToken, SALT_ROUNDS);
    await user.save();
    res.json({ success: true, data: { accessToken, refreshToken } });
  } catch (err) {
    next(err);
  }
};

exports.me = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).select('-passwordHash -refreshToken');
    if (!user) return res.status(404).json({ success: false, message: 'User not found' });
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

exports.updateMe = async (req, res, next) => {
  try {
    const updates = { ...req.body };
    const user = await User.findByIdAndUpdate(req.user._id, updates, { new: true }).select('-passwordHash -refreshToken');
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

exports.uploadAvatar = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const result = await uploadStream(req.file.buffer, `avatars/${req.user._id}`);
    const user = await User.findByIdAndUpdate(req.user._id, { avatar: result.secure_url }, { new: true }).select('-passwordHash -refreshToken');
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};

exports.uploadResume = async (req, res, next) => {
  try {
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });
    const result = await uploadStream(req.file.buffer, `resumes/${req.user._id}`);
    const user = await User.findByIdAndUpdate(req.user._id, { resumeUrl: result.secure_url }, { new: true }).select('-passwordHash -refreshToken');
    res.json({ success: true, data: user });
  } catch (err) {
    next(err);
  }
};
