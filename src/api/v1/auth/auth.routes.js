const express = require('express');
const router = express.Router();

const authController = require('./auth.controller');
const {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
} = require('../../../validators/auth.validator');
const validate = require('../../../middlewares/validate.middleware');

router.post('/register', registerValidator, validate, authController.register);
// router.get('/verify-email', authController.verifyEmail);
// router.post('/login', loginValidator, validate, authController.login);
// router.post('/logout', authController.logout);

// router.post(
//   '/forgot-password',
//   forgotPasswordValidator,
//   validate,
//   authController.forgotPassword
// );

// router.post(
//   '/reset-password',
//   resetPasswordValidator,
//   validate,
//   authController.resetPassword
// );

module.exports = router;
