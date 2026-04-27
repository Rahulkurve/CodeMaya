require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');

const docRoutes = require('./routes/docRoutes');
const askRoutes = require('./routes/askRoutes');
const authRoutes = require('./routes/authRoutes');

const errorHandler = require('./middleware/errorHandler');
const logger = require('./middleware/logger');
const rateLimiter = require('./middleware/rateLimiter');

const app = express();

connectDB();

app.use(express.json());
app.use(logger);

// routes
app.use('/api/docs', docRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/ask', rateLimiter, askRoutes);

// error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));