const axios = require('axios');
require('dotenv').config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const GEMINI_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent';

exports.getAutocomplete = async (partialText) => {
  try {
    const response = await axios.post(
      `${GEMINI_URL}?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: `Suggest 5 word completions for: "${partialText}"`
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
  .split(/,|\n|•|-/) // split by common separators
  .map(s => s.replace(/^\d+\.\s*/, '')) // remove numbering like "1. "
  .map(s => s.replace(/\*\*/g, '').trim()) // remove bold markdown and trim
  .filter(s => s.length > 0 && !s.startsWith('(')); // skip explanation lines

    return suggestions;

  } catch (error) {
    console.error('Gemini API error:', error.response?.data || error.message);
    throw new Error('Autocomplete failed');
  }
};
