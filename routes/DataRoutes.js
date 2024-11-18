// routes/dataRoutes.js
const express = require('express');
const router = express.Router();
const Data = require('../models/Data');

// POST: Receive data from IoT device
router.post('/data', async (req, res) => {
  try {
    const { deviceId, temperature, humidity } = req.body;

    const newData = new Data({
      deviceId,
      temperature,
      humidity,
    });

    await newData.save();
    res.status(201).json({ message: 'Data saved successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to save data.' });
  }
});

// GET: Retrieve all data for the dashboard (no pagination or filtering)
router.get('/data', async (req, res) => {
  try {
    // Fetch all data without any filtering or pagination
    const data = await Data.find().sort({ timestamp: -1 });  // Sort by newest first

    // Send the retrieved data as a response
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve data.' });
  }
});

module.exports = router;
