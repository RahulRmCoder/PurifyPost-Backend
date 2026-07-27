const { getModel } = require('../config/gemini');

const rewriteText = async (text, style = 'formal') => {
  try {
    const model = getModel();

    const stylePrompts = {
      formal: 'Rewrite this text in a formal, professional tone',
      creative: 'Rewrite this text in a creative, engaging way with emojis',
      simple: 'Simplify this text to be easily understood',
      short: 'Make this text more concise (max 50 words)',
      expanded: 'Expand this text with more details and context',
      friendly: 'Rewrite this text in a friendly, casual tone',
      professional: 'Rewrite this text in a business-professional manner',
      grammar: 'Correct grammar and spelling errors in this text'
    };

    const styleInstruction = stylePrompts[style] || stylePrompts.formal;

    const prompt = `${styleInstruction}:

Original Text: "${text}"

Respond with ONLY the rewritten text, no explanations or additional formatting.`;

    const result = await model.generateContent(prompt);
    const response = result.response;
    const rewrittenText = response.text().trim();

    return {
      originalText: text,
      rewrittenText: rewrittenText,
      style: style
    };

  } catch (error) {
    console.error('❌ Rewrite Error:', error.message);
    
    return {
      originalText: text,
      rewrittenText: text,
      style: style,
      error: 'Failed to rewrite text'
    };
  }
};

module.exports = { rewriteText };