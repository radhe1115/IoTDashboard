const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const bodyParser = require("body-parser");
const cors = require("cors");
const { default: axios } = require("axios"); // to get the data from the running database server

const PORT = process.env.PORT || 5000;

async function startServer() {
  const app = express();
  const server = new ApolloServer({
    typeDefs: `
      type DeviceInfo {
        deviceId: String!,
        temperature: Float!,
        humidity: Int!,
      }
      type Query {
        getAllDeviceInfo: [DeviceInfo],
        getDeviceInfo(deviceId: String!): [DeviceInfo],
      }
    `,
    resolvers: {
      Query: {
  
        getAllDeviceInfo: async () => {
          try {
            const response = await axios.get("http://localhost:9000/api/data");
            return response.data;
          } catch (error) {
            console.error("Error fetching device info:", error);
            throw new Error("Failed to fetch device info");
          }
        },
        getDeviceInfo: async (parent, { deviceId }) => {
          try {
            const response = await axios.get("http://localhost:9000/api/data");
            // Filter devices based on the humidity value
            const filteredDevices = response.data.filter(
              (device) => device.deviceId === deviceId);
            return filteredDevices;
          } catch (error) {
            console.error("Error fetching device info:", error);
            throw new Error("Failed to fetch device info");
          }
        },
      },
    },
  });

  app.use(bodyParser.json());
  app.use(cors());

  await server.start();

  app.use("/graphql", expressMiddleware(server));
  app.listen(PORT, () => {
    console.log(`Server Started at port ${PORT}`);
  });
}

startServer();
