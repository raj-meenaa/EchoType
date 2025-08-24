import React, { useState } from 'react';
import axios from 'axios';

const MicButton = ({ setText }) => {
  const [recording, setRecording] = useState(false);
  const [mediaRecorder, setMediaRecorder] = useState(null);
  const [audioChunks, setAudioChunks] = useState([]);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const recorder = new MediaRecorder(stream);
      setMediaRecorder(recorder);

      const chunks = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' }); // browser-supported format
        const formData = new FormData();
        formData.append('audio', audioBlob, 'recording.webm');

        try {
          const response = await axios.post('http://localhost:5001/api/transcribe', formData, {
            headers: {
              'Content-Type': 'multipart/form-data',
            },
          });

          const { transcript } = response.data;
          setText(prev => prev + ' ' + transcript);
        } catch (err) {
          console.error('Transcription failed:', err);
          alert('Could not transcribe audio.');
        }
      };

      // Start recording
      recorder.start();
      setRecording(true);
      setAudioChunks(chunks);

      // Stop after 5 seconds
      setTimeout(() => {
        recorder.stop();
        setRecording(false);
      }, 5000);

    } catch (error) {
      console.error('Microphone access denied or error:', error);
      alert('Microphone access is required.');
    }
  };

  return (
    <button
      onClick={startRecording}
      className={`px-4 py-2 rounded text-white ${recording ? 'bg-gray-500' : 'bg-red-500 hover:bg-red-600'}`}
      disabled={recording}
    >
      {recording ? 'Recording...' : '🎤 Start Mic'}
    </button>
  );
};

export default MicButton;
