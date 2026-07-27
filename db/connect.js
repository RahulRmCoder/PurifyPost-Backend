const mongoose = require('mongoose');

// Connection cache for serverless
let cachedConnection = null;
let connectionPromise = null;

const connectDB = async () => {
  // Return cached connection if exists and is active
  if (cachedConnection && mongoose.connection.readyState === 1) {
    console.log('✅ Using cached MongoDB connection');
    return cachedConnection;
  }

  // Return pending connection promise if one exists
  if (connectionPromise) {
    console.log('⏳ Waiting for pending MongoDB connection...');
    return connectionPromise;
  }

  try {
    const MONGODB_URI = process.env.MONGODB_URI;
    
    if (!MONGODB_URI) {
      throw new Error('❌ MONGODB_URI is not defined in environment variables');
    }

    console.log('🔌 Connecting to MongoDB Atlas...');

    // Connection options optimized for serverless
    const options = {
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
      maxPoolSize: 10,
      minPoolSize: 1,
      maxIdleTimeMS: 10000,
      retryWrites: true,
      retryReads: true,
      w: 'majority'
    };

    // Create connection promise
    connectionPromise = mongoose.connect(MONGODB_URI, options);

    // Wait for connection
    cachedConnection = await connectionPromise;

    console.log('✅ MongoDB Connected Successfully');
    console.log(`📊 Database: ${mongoose.connection.name}`);
    console.log(`🌍 Host: ${mongoose.connection.host}`);

    // Handle connection events
    mongoose.connection.on('error', (err) => {
      console.error('❌ MongoDB Connection Error:', err);
      cachedConnection = null;
      connectionPromise = null;
    });

    mongoose.connection.on('disconnected', () => {
      console.log('⚠️ MongoDB Disconnected');
      cachedConnection = null;
      connectionPromise = null;
    });

    return cachedConnection;

  } catch (error) {
    console.error('❌ MongoDB Connection Failed:', error.message);
    cachedConnection = null;
    connectionPromise = null;
    throw error;
  }
};

// Graceful shutdown (for local development)
process.on('SIGINT', async () => {
  if (mongoose.connection.readyState === 1) {
    await mongoose.connection.close();
    console.log('🔌 MongoDB connection closed through app termination');
    process.exit(0);
  }
});

module.exports = connectDB;