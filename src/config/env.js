const path = require('path');
const dotenv = require('dotenv');

const NODE_ENV = process.env.NODE_ENV || 'development';

dotenv.config({
  path: path.resolve(process.cwd(), `.env.${NODE_ENV}`),
});

const toBoolean = (value) => value === 'true';
const toNumber = (value) => Number(value);

/* ---------- Required Variables ---------- */

const requiredVars = [
  'PORT',
  'MONGO_URI',
  'JWT_SECRET',
];

requiredVars.forEach((key) => {
  if (!process.env[key]) {
    console.error(`❌ Missing required environment variable: ${key}`);
    process.exit(1);
  }
});

/* ---------- Export Flat Config ---------- */

module.exports = {
  nodeEnv: NODE_ENV,

  port: toNumber(process.env.PORT),
  appName: process.env.APP_NAME,

  backendBaseUrl: process.env.BACKEND_BASE_URL,
  frontendBaseUrl: process.env.FRONTEND_BASE_URL,
  corsAllowedOrigins: process.env.CORS_ALLOWED_ORIGINS
    ? process.env.CORS_ALLOWED_ORIGINS.split(',')
    : [],

  mongoUri: process.env.MONGO_URI,

  jwtSecret: process.env.JWT_SECRET,
  jwtAccessTokenExpiresIn: process.env.JWT_ACCESS_TOKEN_EXPIRES_IN || '2h',

  cookieDomain: process.env.COOKIE_DOMAIN,
  cookieSecure: toBoolean(process.env.COOKIE_SECURE),
  cookieSameSite: process.env.COOKIE_SAME_SITE || 'lax',

  stripeSecretKey: process.env.STRIPE_SECRET_KEY,
  stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET,
  stripeEnv: process.env.STRIPE_ENV,

  awsRegion: process.env.AWS_REGION,
  awsAccessKeyId: process.env.AWS_ACCESS_KEY_ID,
  awsSecretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,

  awsS3VideoBucket: process.env.AWS_S3_VIDEO_BUCKET,
  awsS3CertBucket: process.env.AWS_S3_CERT_BUCKET,

  cloudfrontDomain: process.env.CLOUDFRONT_DOMAIN,
  cloudfrontKeyPairId: process.env.CLOUDFRONT_KEY_PAIR_ID,
  cloudfrontPrivateKeyPath: process.env.CLOUDFRONT_PRIVATE_KEY_PATH,

  rateLimitWindowMs: toNumber(process.env.RATE_LIMIT_WINDOW_MS || 60000),
  rateLimitMaxRequests: toNumber(process.env.RATE_LIMIT_MAX_REQUESTS || 200),

  supportEmail: process.env.SUPPORT_EMAIL,
};