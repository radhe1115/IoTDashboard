const express = require("express");
const { ApolloServer } = require("@apollo/server");
const { expressMiddleware } = require("@apollo/server/express4");
const bodyParser = require("body-parser");
const cors = require("cors");
const { default: axios } = require("axios"); //to get data from database

const PORT = process.env.PORT || 5000;

async function startServer() {
  const app = express();
  const server = new ApolloServer({
    typeDefs: `  type Data{
      email: String!
      first_name:String!
      last_name:String!
      gender: String!
      age : Int!
     }

     type  Query{
     getData : [Data]
     }
    `,
    resolvers: {
      Query: {
        getData: async () =>
          (await axios.get(`http://localhost:8000/student`)).data,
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
