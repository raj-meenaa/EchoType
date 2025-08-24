// // backend/server.js
// require('dotenv').config();
// const express = require('express');
// const cors = require('cors');
// const path = require('path');

// const app = express();
// const PORT = process.env.PORT || 5001;

// // 🔑 Ensure service account key is set correctly
// process.env.GOOGLE_APPLICATION_CREDENTIALS = path.join(__dirname, process.env.GOOGLE_APPLICATION_CREDENTIALS);

// // Middlewares
// app.use(cors());
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // Routes
// const autocompleteRoutes = require('./routes/autocompleteRoutes');
// const nextwordRoutes = require('./routes/nextwordRoutes');
// const transcribeRoutes = require('./routes/transcribeRoutes');

// app.use('/api/autocomplete', autocompleteRoutes);
// app.use('/api/nextword', nextwordRoutes);
// app.use('/api/transcribe', transcribeRoutes);

// app.get('/', (req, res) => {
//   res.send('✅ Backend is up and running!');
// });

// // Start server
// app.listen(PORT, () => {
//   console.log(`Server running on http://localhost:${PORT}`);
// });


// backend/server.js
require('dotenv').config();
const path = require('path');

// Ensure GOOGLE_APPLICATION_CREDENTIALS is set
if (!process.env.GOOGLE_APPLICATION_CREDENTIALS) {
  process.env.GOOGLE_APPLICATION_CREDENTIALS = path.join(__dirname, 'config', 'service-account.json');
}

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 5001;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
const autocompleteRoutes = require('./routes/autocompleteRoutes');
const nextWordRoutes = require('./routes/nextWordRoutes');
const transcribeRoutes = require('./routes/transcribeRoutes');

app.use('/api/autocomplete', autocompleteRoutes);
app.use('/api/nextword', nextWordRoutes);
app.use('/api/transcribe', transcribeRoutes);

app.get('/', (req, res) => {
  res.send('✅ Backend is up and running!');
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Using GOOGLE_APPLICATION_CREDENTIALS → ${process.env.GOOGLE_APPLICATION_CREDENTIALS}`);
});
