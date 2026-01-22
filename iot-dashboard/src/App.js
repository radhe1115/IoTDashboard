import React from 'react';
import { ApolloProvider, useQuery } from '@apollo/client';
import client from './graphql/client';
import { GET_ALL_DATA, GET_DEVICE_CONFIG } from './graphql/queries';

const IoTData = () => {
  const { loading, error, data } = useQuery(GET_ALL_DATA);

  if (loading) return <p>Loading IoT data...</p>;
  if (error) return <p>Error loading data.</p>;

  return (
    <div>
      <h2>IoT Data</h2>
      {data.getAllData.map((entry) => (
        <div key={entry.timestamp}>
          <p><strong>Device ID:</strong> {entry.deviceId}</p>
          <p><strong>Temperature:</strong> {entry.temperature} °C</p>
          <p><strong>Humidity:</strong> {entry.humidity} %</p>
          <p><strong>Timestamp:</strong> {new Date(entry.timestamp).toLocaleString()}</p>
          <hr />
        </div>
      ))}
    </div>
  );
};

const DeviceConfig = ({ deviceId }) => {
  const { loading, error, data } = useQuery(GET_DEVICE_CONFIG, {
    variables: { deviceId },
  });

  if (loading) return <p>Loading device configuration...</p>;
  if (error) return <p>Error loading configuration.</p>;

  return (
    <div>
      <h2>Device Configuration (Device ID: {deviceId})</h2>
      <p><strong>Data to Post:</strong> {data.getDeviceConfig.dataToPost.join(', ')}</p>
      <p><strong>Data to Get:</strong> {data.getDeviceConfig.dataToGet.join(', ')}</p>
      <p><strong>Configured on:</strong> {new Date(data.getDeviceConfig.timestamp).toLocaleString()}</p>
    </div>
  );
};

const App = () => {
  return (
    <ApolloProvider client={client}>
      <div className="App">
        <h1>IoT Dashboard</h1>
        <IoTData />
        <DeviceConfig deviceId="device1" />
      </div>
    </ApolloProvider>
  );
};

export default App;
