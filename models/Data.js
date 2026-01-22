const mongoose = require('mongoose');

// Schema for IoT Data
const dataSchema = new mongoose.Schema({
  deviceId: { type: String, required: true },
  temperature: { type: Number },
  humidity: { type: Number },
  timestamp: { type: Date, default: Date.now },
});

const Data = mongoose.model('Data', dataSchema);
module.exports = Data;



