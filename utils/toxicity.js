const { getModel } = require('../config/gemini');

const analyzeToxicity = async (text) => {
  try {
    const model = getModel();

    const prompt = `Analyze the following text for toxicity and provide a JSON response (ONLY JSON, no markdown):

Text: "${text}"

Respond with this exact JSON structure:
{
  "toxicityScore": <number 0-100>,
  "sentiment": "<positive|negative|neutral>",
  "toxicWords": ["word1", "word2"],
  "categories": {
    "hateSpeech": <number 0-100>,
    "bullying": <number 0-100>,
    "harassment": <number 0-100>,
    "spam": <number 0-100>,
    "profanity": <number 0-100>
  },
  "suggestedRewrite": "<clean version of text>"
}

Rules:
- toxicityScore: Overall toxicity (0=clean, 100=extremely toxic)
- sentiment: Overall emotional tone
- toxicWords: List of problematic words found
- categories: Individual toxicity scores per category
- suggestedRewrite: A polite, clean version of the text

IMPORTANT: Return ONLY valid JSON, no additional text or markdown formatting.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const responseText = response.text();

    // Clean response (remove markdown if present)
    const cleanedText = responseText
      .replace(/```json\n?/g, '')
      .replace(/```\n?/g, '')
      .trim();

    const analysis = JSON.parse(cleanedText);

    return {
      toxicityScore: analysis.toxicityScore || 0,
      sentiment: analysis.sentiment || 'neutral',
      toxicWords: analysis.toxicWords || [],
      categories: {
        hateSpeech: analysis.categories?.hateSpeech || 0,
        bullying: analysis.categories?.bullying || 0,
        harassment: analysis.categories?.harassment || 0,
        spam: analysis.categories?.spam || 0,
        profanity: analysis.categories?.profanity || 0
      },
      suggestedRewrite: analysis.suggestedRewrite || text
    };

  } catch (error) {
    console.error('❌ Toxicity Analysis Error:', error.message);
    
    // Fallback response
    return {
      toxicityScore: 0,
      sentiment: 'neutral',
      toxicWords: [],
      categories: {
        hateSpeech: 0,
        bullying: 0,
        harassment: 0,
        spam: 0,
        profanity: 0
      },
      suggestedRewrite: text
    };
  }
};

module.exports = { analyzeToxicity };