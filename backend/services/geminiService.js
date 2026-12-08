
const { GoogleGenAI } = require('@google/genai');
const { logAIUsage } = require('./aiUsageService');

const MODEL = 'gemini-3.5-flash-lite';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const generateAIResponse = async (prompt) => {
  const startTime = Date.now();

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key is missing.');
    }

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt
    });

    await logAIUsage({
      feature: 'roommate_matching',
      model: MODEL,
      status: 'success',
      durationMs: Date.now() - startTime
    });

    return response.text;
  } catch (error) {
    await logAIUsage({
      feature: 'roommate_matching',
      model: MODEL,
      status: 'failed',
      durationMs: Date.now() - startTime,
      errorMessage: 'AI request failed'
    });

    console.error('Gemini API Error:', error.message);
    throw new Error('Unable to generate AI response.');
  }
};

module.exports = { generateAIResponse };
