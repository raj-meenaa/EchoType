const express = require('express');
const router = express.Router();
const multer = require('multer');

// Store uploaded audio in memory (not disk)
const upload = multer({ storage: multer.memoryStorage() });

const { transcribeAudio } = require('../controllers/transcribeController');

// POST /api/transcribe
router.post('/', upload.single('audio'), transcribeAudio);

module.exports = router;
