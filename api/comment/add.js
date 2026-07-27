
const connectDB = require('../../db/connect');
const Comment = require('../../models/Comment');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    await connectDB();

    const {
      userId,
      originalText,
      toxicityScore,
      sentiment,
      toxicWords,
      categories,
      cleanRewrite,
      imageUrl,
      extractedText
    } = req.body;

    // Validation
    if (!originalText) {
      return res.status(400).json({ error: 'originalText is required' });
    }

    if (toxicityScore === undefined || toxicityScore === null) {
      return res.status(400).json({ error: 'toxicityScore is required' });
    }

    // Create comment
    const comment = new Comment({
      userId: userId || 'anonymous',
      originalText,
      toxicityScore,
      sentiment: sentiment || 'neutral',
      toxicWords: toxicWords || [],
      categories: categories || {
        hateSpeech: 0,
        bullying: 0,
        harassment: 0,
        spam: 0,
        profanity: 0
      },
      cleanRewrite,
      imageUrl,
      extractedText
    });

    await comment.save();

    return res.status(201).json({
      success: true,
      message: 'Comment added successfully',
      data: comment
    });

  } catch (error) {
    console.error('❌ Add Comment Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to add comment',
      details: error.message
    });
  }
};