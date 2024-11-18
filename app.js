// app.js
const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const cors = require('cors');
const dataRoutes = require('./routes/DataRoutes');

const app = express();
const PORT = process.env.PORT || 9000;
const MONGODB_URI = 'mongodb://localhost:27017/iot_dashboard'; // Replace with your MongoDB URI

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use('/api', dataRoutes);

// Connect to MongoDB
mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB', err);
  });

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

