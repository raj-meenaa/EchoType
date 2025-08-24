const express = require('express');
const router = express.Router();
const { getNextWord } = require('../services/nextwordService');

router.post('/', async (req, res) => {
  try {
    const { sentence } = req.body;
    const suggestions = await getNextWord(sentence);
    res.json({ suggestions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
