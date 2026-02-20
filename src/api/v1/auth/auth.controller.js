const crypto = require('crypto');
const jwt = require('jsonwebtoken');

const User = require('../../../models/User');
const StudentProfile = require('../../../models/StudentProfile');
const emailService = require('../../../services/email.service');

const {
  jwtSecret,
  jwtAccessTokenExpiresIn,
  frontendBaseUrl,
  cookieSecure,
  cookieSameSite,
  cookieDomain,
} = require('../../../config/env');

const { TOKEN_EXPIRY_TIME } = require('../../../utils/constants');

const generateAccessToken = (userId) => {
  return jwt.sign({ id: userId }, jwtSecret, {
    expiresIn: jwtAccessTokenExpiresIn,
  });
};

exports.register = async (req, res, next) => {
  try {
    const {
      email,
      password,
      firstName,
      lastName,
      country,
      acceptedTermsAt,
    } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser && existingUser.isEmailVerified) {
      return res.status(400).json({ message: 'Email already registered' });
    }

    if (existingUser && !existingUser.isEmailVerified) {
      await User.deleteOne({ _id: existingUser._id });
      await StudentProfile.deleteOne({ userId: existingUser._id });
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
    });

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    user.emailVerificationToken = hashedToken;
    user.emailVerificationExpires =
      Date.now() +
      TOKEN_EXPIRY_TIME.EMAIL_VERIFICATION_EXPIRY_MINUTES * 60 * 1000;

    await user.save();

    const verifyUrl = `${frontendBaseUrl}/verify-email?token=${rawToken}`;

    await emailService.sendEmail({
      to: user.email,
      subject: 'Verify your email',
      htmlMessage: `<div style="font-family: sans-serif; padding: 20px; line-height: 1.6;"><h3>Welcome to Alfiya Academy!</h3> <p>Please verify your email to start your courses:</p> <a href="${verifyUrl}" style="background: #007bff; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px; display: inline-block;"> Verify Email </a> <p style="margin-top: 20px; font-size: 12px; color: #666;"> Link not working? Copy this: ${verifyUrl} </p> </div>`,
      textMessage: `Click to verify your email: ${verifyUrl}`,
    });

    res.status(201).json({
      message: 'Registration successful. Please verify your email.',
    });
  } catch (err) {
    next(err);
  }
};

exports.verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.query;

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      emailVerificationToken: hashedToken,
      emailVerificationExpires: { $gt: Date.now() },
    });

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationExpires = undefined;

    await user.save();

    res.json({ message: 'Email verified successfully' });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email }).select('+password');

    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    if (!user.isEmailVerified) {
      return res.status(400).json({ message: 'Please verify your email first' });
    }

    const isMatch = await user.comparePassword(password);

    if (!isMatch) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const accessToken = generateAccessToken(user._id);

    res.cookie('accessToken', accessToken, {
      httpOnly: true,
      secure: cookieSecure,
      sameSite: cookieSameSite,
      domain: cookieDomain,
    });

    res.json({ message: 'Login successful' });
  } catch (err) {
    next(err);
  }
};

exports.logout = async (req, res) => {
  res.clearCookie('accessToken', {
    httpOnly: true,
    secure: cookieSecure,
    sameSite: cookieSameSite,
    domain: cookieDomain,
  });

  res.json({ message: 'Logged out successfully' });
};

exports.forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });

    if (!user || !user.isEmailVerified) {
      return res.status(400).json({ message: 'Invalid request' });
    }

    const rawToken = crypto.randomBytes(32).toString('hex');
    const hashedToken = crypto.createHash('sha256').update(rawToken).digest('hex');

    user.passwordResetToken = hashedToken;
    user.passwordResetExpires =
      Date.now() +
      TOKEN_EXPIRY_TIME.PASSWORD_RESET_EXPIRY_MINUTES * 60 * 1000;

    await user.save();

    const resetUrl = `${frontendBaseUrl}/reset-password?token=${rawToken}`;

    await emailService.sendEmail({
      to: user.email,
      subject: 'Reset your password',
      text: `Click to reset password: ${resetUrl}`,
    });

    res.json({ message: 'Password reset link sent to email' });
  } catch (err) {
    next(err);
  }
};

exports.resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    const hashedToken = crypto.createHash('sha256').update(token).digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() },
    }).select('+password');

    if (!user) {
      return res.status(400).json({ message: 'Invalid or expired token' });
    }

    user.password = newPassword;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;

    await user.save();

    res.json({ message: 'Password reset successful' });
  } catch (err) {
    next(err);
  }
};