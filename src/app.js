const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const {
  nodeEnv,
  corsAllowedOrigins,
  rateLimitWindowMs,
  rateLimitMaxRequests,
} = require('./config/env');

const apiRoutes = require('./api/v1/routes');
const errorMiddleware = require('./middlewares/error.middleware');

const app = express();

/* ---------------- Security Headers ---------------- */
app.use(helmet());

/* ---------------- CORS ---------------- */
app.use(
  cors({
    origin: function (origin, callback) {
      if (!origin) return callback(null, true);

      if (
        corsAllowedOrigins.length === 0 ||
        corsAllowedOrigins.includes(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error('Not allowed by CORS'));
      }
    },
    credentials: true,
  })
);

/* ---------------- Rate Limiting ---------------- */
app.use(
  rateLimit({
    windowMs: rateLimitWindowMs,
    max: rateLimitMaxRequests,
    message: 'Too many requests, please try again later.',
  })
);

/* ---------------- Body Parsing ---------------- */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

/* ---------------- Health Check ---------------- */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    environment: nodeEnv,
  });
});

/* ---------------- API Routes ---------------- */
app.use('/api/v1', apiRoutes);

/* ---------------- Error Handler ---------------- */
app.use(errorMiddleware);

module.exports = app;