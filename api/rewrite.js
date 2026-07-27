
const { rewriteText } = require('../utils/rewriteText');
const connectDB = require('../db/connect');
const Comment = require('../models/Comment');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { text, style, userId } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    const validStyles = ['formal', 'creative', 'simple', 'short', 'expanded', 'friendly', 'professional', 'grammar'];
    const selectedStyle = validStyles.includes(style) ? style : 'formal';

    console.log(`✍️ Rewriting text in ${selectedStyle} style...`);
    const result = await rewriteText(text, selectedStyle);

    // Save to database
    await connectDB();
    const comment = new Comment({
      userId: userId || 'anonymous',
      originalText: text,
      toxicityScore: 0, // Rewrite doesn't analyze toxicity
      sentiment: 'neutral',
      toxicWords: [],
      categories: {
        hateSpeech: 0,
        bullying: 0,
        harassment: 0,
        spam: 0,
        profanity: 0
      },
      cleanRewrite: result.rewrittenText
    });

    await comment.save();
    console.log('✅ Rewrite saved to database');

    return res.status(200).json({
      success: true,
      data: {
        ...result,
        id: comment._id
      }
    });

  } catch (error) {
    console.error('❌ Rewrite Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to rewrite text',
      details: error.message
    });
  }
};