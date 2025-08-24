const axios = require('axios');
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

exports.getNextWord = async (sentence) => {
  try {
    const response = await axios.post(
      `${GEMINI_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Suggest the top 5 possible next words to continue the sentence: "${sentence}". 
                Return only the words, separated by commas.`
              }
            ]
          }
        ]
      },
      {
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    const rawText =
      response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    // Clean + format suggestions
    const suggestions = rawText
      .split(/,|\n|•|-/) // split by commas, newlines, bullets, dashes
      .map((s) => s.replace(/^\d+\.\s*/, '')) // remove numbering
      .map((s) => s.replace(/\*\*/g, '').trim()) // remove bold formatting + trim
      .filter((s) => s.length > 0 && !s.startsWith('(')); // remove junk

    return suggestions;
  } catch (error) {
    console.error(
      'Gemini API error (nextword):',
      error.response?.data || error.message
    );
    throw new Error('Next-word prediction failed');
  }
};
