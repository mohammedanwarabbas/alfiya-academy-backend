const http = require('http');
const app = require('./app');
const connectDB = require('./config/db');
const logger = require('./config/logger');
const {
  port,
  nodeEnv,
} = require('./config/env');

const startServer = async () => {
  try {
    await connectDB();

    const server = http.createServer(app);

    server.listen(port, () => {
      logger.info(`Server running in ${nodeEnv} mode on port ${port}`);
    });

    // Graceful shutdown
    const shutdown = () => {
      logger.info('Shutting down server...');
      server.close(() => {
        logger.info('Server closed');
        process.exit(0);
      });
    };

    process.on('SIGINT', shutdown);
    process.on('SIGTERM', shutdown);

  } catch (error) {
    logger.error('Server failed to start:', error);
    process.exit(1);
  }
};

startServer();