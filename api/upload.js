
const { extractTextFromImage } = require('../utils/extractText');
const { analyzeToxicity } = require('../utils/toxicity');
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
    const { image, userId } = req.body;

    if (!image) {
      return res.status(400).json({ error: 'Image data is required' });
    }

    // Extract mime type from base64 string
    // Format: data:image/jpeg;base64,/9j/4AAQ...
    const mimeTypeMatch = image.match(/data:(image\/[a-zA-Z]+);base64,/);
    const mimeType = mimeTypeMatch ? mimeTypeMatch[1] : 'image/png';

    console.log('📄 Detected MIME type:', mimeType);

    // Convert base64 to buffer
    const base64Data = image.split(',')[1];
    if (!base64Data) {
      return res.status(400).json({ error: 'Invalid image data format' });
    }

    const imageBuffer = Buffer.from(base64Data, 'base64');

    // Extract text using OCR with mime type
    console.log('📸 Extracting text from image...');
    const ocrResult = await extractTextFromImage(imageBuffer, mimeType);

    if (!ocrResult.success || !ocrResult.text) {
      return res.status(400).json({
        success: false,
        error: ocrResult.error || 'No text found in image'
      });
    }

    // Analyze extracted text
    console.log('🔍 Analyzing extracted text...');
    const analysis = await analyzeToxicity(ocrResult.text);

    // Save to database
    await connectDB();
    const comment = new Comment({
      userId: userId || 'anonymous',
      originalText: ocrResult.text,
      toxicityScore: analysis.toxicityScore,
      sentiment: analysis.sentiment,
      toxicWords: analysis.toxicWords,
      categories: analysis.categories,
      cleanRewrite: analysis.suggestedRewrite,
      imageUrl: image.substring(0, 100) + '...', // Store truncated base64
      extractedText: ocrResult.text
    });

    await comment.save();

    return res.status(200).json({
      success: true,
      message: 'Image processed successfully',
      data: {
        id: comment._id,
        extractedText: ocrResult.text,
        toxicityScore: analysis.toxicityScore,
        sentiment: analysis.sentiment,
        toxicWords: analysis.toxicWords,
        categories: analysis.categories,
        suggestedRewrite: analysis.suggestedRewrite
      }
    });

  } catch (error) {
    console.error('❌ Upload Error:', error);
    return res.status(500).json({
      success: false,
      error: 'Failed to process image',
      details: error.message
    });
  }
};