
require('dotenv').config();

const { generateAIResponse } = require('./services/geminiService');

async function testGemini() {
  try {
    console.log('Connecting to Gemini...');

    const response = await generateAIResponse(
      'Introduce RoomSync in exactly two short sentences.'
    );

    console.log('\nGemini response:');
    console.log(response);

    console.log('\nGemini connection successful!');
  } catch (error) {
    console.error('\nGemini test failed:', error.message);
    process.exitCode = 1;
  }
}

testGemini();
