const { transcribeAudio: transcribeService } = require('../services/transcribeService');

exports.transcribeAudio = async (req, res) => {
  const audioFile = req.file;

  if (!audioFile) {
    return res.status(400).json({ error: 'No audio uploaded' });
  }

  try {
    const transcript = await transcribeService(audioFile.buffer);
    res.json({ transcript });
  } catch (err) {
    console.error('❌ Transcription error:', err.message);
    res.status(500).json({ error: 'Transcription failed', details: err.message });
  }
};
