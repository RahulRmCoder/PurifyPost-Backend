
const connectDB = require('../db/connect');
const mongoose = require('mongoose');

module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    return res.status(200).json({
      success: true,
      message: 'Database connected successfully',
      database: mongoose.connection.name,
      host: mongoose.connection.host,
      readyState: mongoose.connection.readyState
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      error: 'Database connection failed',
      details: error.message
    });
  }
};