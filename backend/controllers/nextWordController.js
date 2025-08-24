const { getNextWord } = require('../services/nextWordService');

exports.getNextWordSuggestions = async (req, res) => {
  const { sentence } = req.body;

  if (!sentence || sentence.trim().length === 0) {
    return res.status(400).json({ error: 'Sentence is required' });
  }

  try {
    const suggestions = await getNextWord(sentence);
    res.json({ suggestions });
  } catch (err) {
    console.error('Next-word prediction error:', err);
    res.status(500).json({ error: 'Next-word prediction failed' });
  }
};
