
const { GoogleGenAI } = require('@google/genai');
const { logAIUsage } = require('./aiUsageService');

const MODEL = 'gemini-3.5-flash-lite';
const MAX_ATTEMPTS = 3;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

const wait = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const isTemporaryError = (error) => {
  const message = String(error.message || '');

  return (
    [429, 500, 502, 503, 504].includes(error.status) ||
    /429|500|502|503|504|UNAVAILABLE|RESOURCE_EXHAUSTED|high demand/i.test(message)
  );
};

const generateAIResponse = async (prompt) => {
  const startTime = Date.now();

  try {
    if (!process.env.GEMINI_API_KEY) {
      throw new Error('Gemini API key is missing.');
    }

    let response;

    for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: MODEL,
          contents: prompt
        });

        break;
      } catch (error) {
        if (!isTemporaryError(error) || attempt === MAX_ATTEMPTS) {
          throw error;
        }

        console.warn(
          `Gemini temporarily unavailable. Retrying (${attempt}/${MAX_ATTEMPTS - 1})...`
        );

        await wait(attempt * 1500);
      }
    }

    if (!response?.text) {
      throw new Error('Gemini returned an empty response.');
    }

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
