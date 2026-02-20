const { body } = require('express-validator');

/*
|--------------------------------------------------------------------------
| Registration Validator
|--------------------------------------------------------------------------
| Validates both User + StudentProfile required fields.
| Only required fields enforced here.
*/
const registerValidator = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),

  body('firstName').notEmpty().withMessage('First name is required'),
  body('lastName').notEmpty().withMessage('Last name is required'),
  body('country').notEmpty().withMessage('Country is required'),
  body('acceptedTermsAt')
    .notEmpty()
    .withMessage('Terms must be accepted'),
];

/*
|--------------------------------------------------------------------------
| Login Validator
|--------------------------------------------------------------------------
*/
const loginValidator = [
  body('email').isEmail().withMessage('Valid email required'),
  body('password').notEmpty().withMessage('Password required'),
];

/*
|--------------------------------------------------------------------------
| Forgot Password Validator
|--------------------------------------------------------------------------
*/
const forgotPasswordValidator = [
  body('email').isEmail().withMessage('Valid email required'),
];

/*
|--------------------------------------------------------------------------
| Reset Password Validator
|--------------------------------------------------------------------------
*/
const resetPasswordValidator = [
  body('token').notEmpty().withMessage('Token required'),
  body('newPassword')
    .isLength({ min: 8 })
    .withMessage('Password must be at least 8 characters'),
];

module.exports = {
  registerValidator,
  loginValidator,
  forgotPasswordValidator,
  resetPasswordValidator,
};