module.exports = {

  ROLES: {
    ADMIN: 'admin',
    STUDENT: 'student',
  },

  TOKEN_EXPIRY_TIME : {
  EMAIL_VERIFICATION_EXPIRY_MINUTES: 15,
  PASSWORD_RESET_EXPIRY_MINUTES: 10,
},

  QUIZ_TYPES: {
    SINGLE: 'single',
    MULTIPLE: 'multiple',
    TRUE_FALSE: 'true-false',
  },

  PAYMENT_STATUS: {
    PENDING: 'pending',
    SUCCESS: 'success',
    FAILED: 'failed',
  },

  STRIPE_EVENTS: {
    PAYMENT_INTENT_SUCCEEDED: 'payment_intent.succeeded',
  },

  HTTP_STATUS: {
    OK: 200,
    CREATED: 201,
    BAD_REQUEST: 400,
    UNAUTHORIZED: 401,
    FORBIDDEN: 403,
    NOT_FOUND: 404,
    INTERNAL_SERVER_ERROR: 500,
  },

  PROGRESS: {
    COMPLETE_PERCENT: 90,
  }

};