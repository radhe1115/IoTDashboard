const { gql } = require('apollo-server-express');

// Define GraphQL schema
const typeDefs = gql`
  type Data {
   id: ID!
    deviceId: String!
    temperature: Float
    humidity: Float
    timestamp: String
  }

  type DeviceConfig {
    deviceId: String!
    dataToPost: [String]!
    dataToGet: [String]!
    timestamp: String
  }

  type Query {
    # Fetch all IoT data
    getAllData: [Data]
    
    # Fetch IoT data by device ID
    getDataByDevice(deviceId: String!): [Data]
    
    # Fetch device configuration by device ID
    getDeviceConfig(deviceId: String!): DeviceConfig
  }

  type Mutation {
    # Save data from IoT device
    saveData(deviceId: String!, temperature: Float, humidity: Float): Data
    
    # Configure a device's data to post and get
    configureDevice(deviceId: String!, dataToPost: [String]!, dataToGet: [String]!): DeviceConfig
  }
`;

module.exports = typeDefs;
