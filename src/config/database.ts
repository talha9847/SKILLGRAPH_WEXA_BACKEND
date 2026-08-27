import neo4j from "neo4j-driver";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error("CognoDB environment variables are missing");
}

export const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

export async function verifyDatabaseConnection(): Promise<void> {
  const session = driver.session();

  try {
    await session.run("RETURN 1 AS result");
    console.log("✅ CognoDB connected successfully");
  } finally {
    await session.close();
  }
}