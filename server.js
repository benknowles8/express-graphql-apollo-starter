const express = require('express');
const { ApolloServer, gql } = require('apollo-server-express');

const typeDefs = gql`type Query { hello: String }`;
const resolvers = { Query: { hello: () => 'Hello GraphQL' } };

async function start() {
  const app = express();
  const server = new ApolloServer({ typeDefs, resolvers });
  await server.start();
  server.applyMiddleware({ app });
  app.listen(4000, () => console.log('Server ready'));
}
start();
