import express from "express";
import dotenv from "dotenv";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import { prisma } from "./lib/db.js";

dotenv.config();
const app = express();
const PORT = Number(process.env.PORT) || 8000;

async function init() {
  app.get("/", (_req, res) => {
    res.json({ message: "Server is Started" });
  });

  app.use(express.json());

  const gqlServer = new ApolloServer({
    typeDefs: `
      type Query {
        hello: String
        say(name:String) : String
      }
    type Mutation {
       createUser(firstName:String!,lastName:String!,password:String!,email:String!):Boolean
    }

    `,
    resolvers: {
      Query: {
        hello: () => "Hey there, I am graphql Server",
        say: (_, { name }: { name: string }) => `Hey ${name}, How are you ?`,
      },
      Mutation: {
        createUser: async (
          _,
          {
            firstName,
            lastName,
            password,
            email,
          }: {
            firstName: string;
            lastName: string;
            password: string;
            email: string;
          },
        ) => {
          console.log("DATABASE_URL:", process.env.DATABASE_URL);
          await prisma.newUser.create({
            data: {
              firstName,
              lastName,
              password,
              email,
              salt: "random_salt",
            },
          });
          return true;
        },
      },
    },
  });

  await gqlServer.start();

  app.use("/graphql", expressMiddleware(gqlServer));

  app.listen(PORT, () => console.log(`Server is starting on port ${PORT}`));
}

void init();
