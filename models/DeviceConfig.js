const mongoose = require('mongoose');

// Schema for Device Configuration
const deviceConfigSchema = new mongoose.Schema({
  deviceId: { type: String, required: true, unique: true },
  dataToPost: { type: [String], required: true },
  dataToGet: { type: [String], required: true },
  timestamp: { type: Date, default: Date.now },
});

const DeviceConfig = mongoose.model('DeviceConfig', deviceConfigSchema);
module.exports = DeviceConfig;
