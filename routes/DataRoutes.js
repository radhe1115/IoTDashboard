const express = require('express');
const router = express.Router();
const Data = require('../models/Data');
const DeviceConfig = require('../models/DeviceConfig');

// POST: Receive data from IoT device
router.post('/data', async (req, res) => {
  try {
    const { deviceId, temperature, humidity } = req.body;
    const newData = new Data({ deviceId, temperature, humidity });
    await newData.save();
    res.status(201).json({ message: 'Data saved successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save data.' });
  }
});

// GET: Retrieve all data for the dashboard
router.get('/data', async (req, res) => {
  try {
    const data = await Data.find().sort({ timestamp: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve data.' });
  }
});

// POST: Configure device
router.post('/config/device', async (req, res) => {
  try {
    const { deviceId, dataToPost, dataToGet } = req.body;
    let config = await DeviceConfig.findOne({ deviceId });

    if (config) {
      config.dataToPost = dataToPost;
      config.dataToGet = dataToGet;
    } else {
      config = new DeviceConfig({ deviceId, dataToPost, dataToGet });
    }

    await config.save();
    res.status(201).json({ message: 'Device configuration saved successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to configure device.' });
  }
});

// GET: Retrieve configuration by device ID
router.get('/config/device/:deviceId', async (req, res) => {
  try {
    const { deviceId } = req.params;
    const config = await DeviceConfig.findOne({ deviceId });
    if (!config) return res.status(404).json({ error: 'Configuration not found.' });
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve configuration.' });
  }
});

module.exports = router;
