
const connectDB = require('../../db/connect');
const Comment = require('../../models/Comment');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    const { id } = req.query;

    if (!id) {
      return res.status(400).json({ error: 'Comment ID is required' });
    }

    const comment = await Comment.findById(id);

    if (!comment) {
      return res.status(404).json({ error: 'Comment not found' });
    }

    return res.status(200).json({
      success: true,
      data: comment
    });

  } catch (error) {
    console.error('❌ Get Comment Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch comment',
      details: error.message
    });
  }
};