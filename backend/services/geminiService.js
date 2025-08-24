const axios = require('axios');
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

exports.getAutocomplete = async (partialText) => {
  if (!GEMINI_API_KEY) {
    console.error("❌ GEMINI_API_KEY is missing from .env");
    throw new Error('Missing Gemini API Key');
  }

  try {
    const response = await axios.post(
      `${GEMINI_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Suggest 5 likely next words or phrases for: "${partialText}"`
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

    const rawText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || '';

    const suggestions = rawText
      .split(/,|\n|•|-/)
      .map(s => s.trim())
      .filter(Boolean);

    console.log('✅ Gemini suggestions:', suggestions);
    return suggestions;

  } catch (error) {
    console.error('❌ Gemini API error:', error.response?.data || error.message);
    throw new Error('Autocomplete failed');
  }
};
