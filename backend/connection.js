const mongoose = require('mongoose');
require('dotenv').config();

const dns = require('node:dns/promises');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const url = process.env.MONGO_URI;
if (!url) {
  console.error('MONGO_URI is not defined in .env');
  process.exit(1);
}

const maxRetries = 5;
const retryDelayMs = 5000;

async function connectWithRetry(attempt = 1) {
  try {
    await mongoose.connect(url, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('Database connected');
  } catch (err) {
    console.error(`DB Error (attempt ${attempt}/${maxRetries}):`, err.message || err);
    if (attempt < maxRetries) {
      console.log(`Retrying MongoDB connection in ${retryDelayMs / 1000}s...`);
      setTimeout(() => connectWithRetry(attempt + 1), retryDelayMs);
    } else {
      console.error('MongoDB connection failed after maximum retry attempts.');
    }
  }
}

connectWithRetry();

mongoose.connection.on('disconnected', () => {
  console.warn('MongoDB disconnected.');
});

mongoose.connection.on('reconnected', () => {
  console.log('MongoDB reconnected.');
});

module.exports = mongoose;