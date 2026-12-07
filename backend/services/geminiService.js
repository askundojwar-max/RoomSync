
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const generateAIResponse = async (prompt) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key is missing.');
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error('Gemini API Error:', error.message);
    throw new Error('Unable to generate AI response.');
  }
};

module.exports = { generateAIResponse };
