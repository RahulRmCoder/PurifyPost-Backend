const connectDB = require('../../db/connect');
const Comment = require('../../models/Comment');
const { analyzeToxicity } = require('../../utils/toxicity');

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
    // Check environment variables
    if (!process.env.MONGODB_URI) {
      return res.status(500).json({ error: 'MONGODB_URI not configured' });
    }
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ error: 'GEMINI_API_KEY not configured' });
    }

    await connectDB();

    const { text, userId, imageUrl, extractedText } = req.body;

    if (!text) {
      return res.status(400).json({ error: 'Text is required' });
    }

    console.log('🔍 Analyzing toxicity for:', text);
    const analysis = await analyzeToxicity(text);

    const comment = new Comment({
      userId: userId || 'anonymous',
      originalText: text,
      toxicityScore: analysis.toxicityScore,
      sentiment: analysis.sentiment,
      toxicWords: analysis.toxicWords,
      categories: analysis.categories,
      cleanRewrite: analysis.suggestedRewrite,
      imageUrl: imageUrl || null,
      extractedText: extractedText || null
    });

    await comment.save();

    return res.status(200).json({
      success: true,
      message: 'Text analyzed and saved successfully',
      data: {
        id: comment._id,
        toxicityScore: analysis.toxicityScore,
        sentiment: analysis.sentiment,
        toxicWords: analysis.toxicWords,
        categories: analysis.categories,
        suggestedRewrite: analysis.suggestedRewrite
      }
    });

  } catch (error) {
    console.error('❌ Moderate Comment Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to moderate comment',
      details: error.message
    });
  }
};