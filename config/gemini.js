const { GoogleGenerativeAI } = require('@google/generative-ai');

let genAI = null;

const initializeGemini = () => {
  if (genAI) return genAI;

  // Vercel automatically loads .env
  const apiKey = process.env.GEMINI_API_KEY;
  
  if (!apiKey) {
    throw new Error('❌ GEMINI_API_KEY is not defined in environment variables');
  }

  genAI = new GoogleGenerativeAI(apiKey);
  console.log('✅ Gemini AI initialized');
  return genAI;
};

const getModel = () => {
  const ai = initializeGemini();
  return ai.getGenerativeModel({ model: 'gemini-2.5-flash' });
};

module.exports = { initializeGemini, getModel };