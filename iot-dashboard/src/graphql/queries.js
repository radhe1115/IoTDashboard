import { gql } from '@apollo/client';

// Query to get all IoT data
export const GET_ALL_DATA = gql`
  query GetAllData {
    getAllData {
      id
      deviceId
      temperature
      humidity
      timestamp
    }
  }
`;

// Query to get a device configuration by device ID
export const GET_DEVICE_CONFIG = gql`
  query GetDeviceConfig($deviceId: String!) {
    getDeviceConfig(deviceId: $deviceId) {
      deviceId
      dataToPost
      dataToGet
      timestamp
    }
  }
`;
