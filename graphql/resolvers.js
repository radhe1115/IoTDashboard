const Data = require('../models/Data');
const DeviceConfig = require('../models/DeviceConfig');

const resolvers = {
  Query: {
    getAllData: async () => {
      try {
        return await Data.find().sort({ timestamp: -1 });
      } catch (err) {
        throw new Error('Failed to retrieve data.');
      }
    },

    getDataByDevice: async (_, { deviceId }) => {
      try {
        return await Data.find({ deviceId }).sort({ timestamp: -1 });
      } catch (err) {
        throw new Error('Failed to retrieve data.');
      }
    },

    getDeviceConfig: async (_, { deviceId }) => {
      try {
        const config = await DeviceConfig.findOne({ deviceId });
        if (!config) throw new Error('Configuration not found.');
        return config;
      } catch (err) {
        throw new Error('Failed to retrieve configuration.');
      }
    },
  },

  Mutation: {
    saveData: async (_, { deviceId, temperature, humidity }) => {
      try {
        const newData = new Data({ deviceId, temperature, humidity });
        await newData.save();
        return newData;
      } catch (err) {
        throw new Error('Failed to save data.');
      }
    },

    configureDevice: async (_, { deviceId, dataToPost, dataToGet }) => {
      try {
        let config = await DeviceConfig.findOne({ deviceId });
        if (config) {
          config.dataToPost = dataToPost;
          config.dataToGet = dataToGet;
        } else {
          config = new DeviceConfig({ deviceId, dataToPost, dataToGet });
        }
        await config.save();
        return config;
      } catch (err) {
        throw new Error('Failed to configure device.');
      }
    },
  },
};

module.exports = resolvers;
