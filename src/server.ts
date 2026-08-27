import dotenv from "dotenv";
import app from "./app.js";
import { verifyDatabaseConnection, driver } from "./config/database.js";

dotenv.config();

const PORT = process.env.PORT || 5000;

async function startServer(): Promise<void> {
  try {
    await verifyDatabaseConnection();

    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error);

    await driver.close();

    process.exit(1);
  }
}

startServer();
