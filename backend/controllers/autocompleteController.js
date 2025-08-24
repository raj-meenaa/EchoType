const { getAutocomplete } = require('../services/autocompleteService');

exports.getAutocompleteSuggestions = async (req, res) => {
  const { partialText } = req.body;

  try {
    const suggestions = await getAutocomplete(partialText);
    res.json({ suggestions });
  } catch (err) {
    console.error('Autocomplete error:', err.message);
    
    res.status(500).json({ error: 'Autocomplete failed' });
  }
};
