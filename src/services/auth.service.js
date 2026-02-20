const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const StudentProfile = require('../models/StudentProfile');
const { sendEmail } = require('./email.service');
const {
  jwtSecret,
  jwtAccessTokenExpiresIn,
  frontendBaseUrl,
} = require('../config/env');
const { TOKEN_EXPIRY_TIME } = require('../utils/constants');

/*
|--------------------------------------------------------------------------
| Generate JWT Access Token
|--------------------------------------------------------------------------
*/
function generateAccessToken(userId) {
  return jwt.sign({ userId }, jwtSecret, {
    expiresIn: jwtAccessTokenExpiresIn,
  });
}

/*
|--------------------------------------------------------------------------
| Generate Secure Token (for email verification / reset)
|--------------------------------------------------------------------------
*/
function generateSecureToken() {
  const rawToken = crypto.randomBytes(32).toString('hex');
  const hashedToken = crypto
    .createHash('sha256')
    .update(rawToken)
    .digest('hex');

  return { rawToken, hashedToken };
}

/*
|--------------------------------------------------------------------------
| Register User + Student Profile
|--------------------------------------------------------------------------
*/
async function register(data) {
  const {
    email,
    password,
    firstName,
    lastName,
    country,
    acceptedTermsAt,
    ...optionalFields
  } = data;

  const existingUser = await User.findOne({ email });

  if (existingUser && existingUser.isEmailVerified) {
    throw new Error('Email already registered');
  }

  if (existingUser && !existingUser.isEmailVerified) {
    await StudentProfile.deleteOne({ userId: existingUser._id });
    await User.deleteOne({ _id: existingUser._id });
  }

  const user = await User.create({
    email,
    password,
    role: 'student',
  });

  await StudentProfile.create({
    userId: user._id,
    firstName,
    lastName,
    country,
    acceptedTermsAt,
    ...optionalFields,
  });

  const { rawToken, hashedToken } = generateSecureToken();

  user.emailVerificationToken = hashedToken;
  user.emailVerificationExpires =
    Date.now() +
    TOKEN_EXPIRY_TIME.EMAIL_VERIFICATION_EXPIRY_MINUTES * 60 * 1000;

  await user.save();

  const verifyUrl = `${frontendBaseUrl}/verify-email?token=${rawToken}`;

  await sendEmail({
    to: email,
    subject: 'Verify your email',
    html: `<p>Please verify your email:</p><a href="${verifyUrl}">${verifyUrl}</a>`,
  });

  return true;
}

/*
|--------------------------------------------------------------------------
| Verify Email
|--------------------------------------------------------------------------
*/
async function verifyEmail(token) {
  const hashedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  const user = await User.findOne({
    emailVerificationToken: hashedToken,
    emailVerificationExpires: { $gt: Date.now() },
  });

  if (!user) throw new Error('Invalid or expired token');

  user.isEmailVerified = true;
  user.emailVerificationToken = undefined;
  user.emailVerificationExpires = undefined;

  await user.save();
}

/*
|--------------------------------------------------------------------------
| Login
|--------------------------------------------------------------------------
*/
async function login(email, password) {
  const user = await User.findOne({ email }).select('+password');

  if (!user) throw new Error('Invalid credentials');

  const isMatch = await user.comparePassword(password);

  if (!isMatch) throw new Error('Invalid credentials');

  if (!user.isEmailVerified)
    throw new Error('Please verify your email first');

  const token = generateAccessToken(user._id);

  return token;
}

/*
|--------------------------------------------------------------------------
| Forgot Password
|--------------------------------------------------------------------------
*/
async function forgotPassword(email) {
  const user = await User.findOne({ email });

  if (!user || !user.isEmailVerified) return;

  const { rawToken, hashedToken } = generateSecureToken();

  user.passwordResetToken = hashedToken;
  user.passwordResetExpires =
    Date.now() +
    TOKEN_EXPIRY_TIME.PASSWORD_RESET_EXPIRY_MINUTES * 60 * 1000;

  await user.save();

  const resetUrl = `${frontendBaseUrl}/reset-password?token=${rawToken}`;

  await sendEmail({
    to: email,
    subject: 'Reset your password',
    html: `<p>Reset your password:</p><a href="${resetUrl}">${resetUrl}</a>`,
  });
}

/*
|--------------------------------------------------------------------------
| Reset Password
|--------------------------------------------------------------------------
*/
async function resetPassword(token, newPassword) {
  const hashedToken = crypto
    .createHash('sha256')
    .update(token)
    .digest('hex');

  const user = await User.findOne({
    passwordResetToken: hashedToken,
    passwordResetExpires: { $gt: Date.now() },
  }).select('+password');

  if (!user) throw new Error('Invalid or expired token');

  user.password = newPassword;
  user.passwordResetToken = undefined;
  user.passwordResetExpires = undefined;

  await user.save();
}

module.exports = {
  register,
  verifyEmail,
  login,
  forgotPassword,
  resetPassword,
};