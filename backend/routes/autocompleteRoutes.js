
const express = require('express');
const router = express.Router();
const { getAutocompleteSuggestions } = require('../controllers/autocompleteController');

router.post('/', (req, res, next) => {
  console.log('✅ Router hit!');
  next();
}, getAutocompleteSuggestions);

module.exports = router;
