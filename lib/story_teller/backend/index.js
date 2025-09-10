require('dotenv').config();
const express = require('express');
const cors = require('cors');
const logger = require('./utils/logger');
const errorHandler = require('./utils/errorHandler');
const healthRoutes = require('./routes/healthRoutes');
const storyRoutes = require('./routes/storyRoute');

const PORT = process.env.PORT || 3000;

// Initialize express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: '4mb' }));
app.use(logger.requestLogger);

// Routes
app.use('/api/health', healthRoutes);
app.use('/api', storyRoutes);

// Error handling
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  logger.info(`✅ Server running on port ${PORT}`);
  
  // Log environment setup for debugging
  logger.info(`Environment check: OPENAI=${!!process.env.OPENAI_API_KEY}, ELEVEN=${!!process.env.ELEVEN_API_KEY}, S3=${!!process.env.S3_BUCKET_NAME}`);
});

module.exports = app; // For testing purposes