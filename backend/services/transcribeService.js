const speech = require('@google-cloud/speech');
const client = new speech.SpeechClient();

exports.transcribeAudio = async (audioBuffer) => {
  try {
    const audioBytes = audioBuffer.toString('base64');

    const request = {
      audio: { content: audioBytes },
      config: {
        encoding: 'MP3',        // Change to "LINEAR16" if uploading .wav
        sampleRateHertz: 16000, // Match actual file rate!
        languageCode: 'en-US',
        enableAutomaticPunctuation: true, // Makes transcript readable
      },
    };

    const [response] = await client.recognize(request);

    if (!response.results || response.results.length === 0) {
      throw new Error("No transcription results");
    }

    const transcript = response.results
      .map(result => result.alternatives[0].transcript)
      .join(' ');

    return transcript;
  } catch (err) {
    console.error("⚠️ Google Speech API error:", err);
    throw err;
  }
};
