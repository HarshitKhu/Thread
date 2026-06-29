import "dotenv/config";
import { Client } from "pg";

const client = new Client({
  host: "localhost",
  port: 5432,
  user: "postgres",
  password: "newpassword",
  database: "prisma_postgres",
});

try {
  await client.connect();
  console.log("Connected Successfully");
  await client.end();
} catch (err) {
  console.error(err);
}