import "dotenv/config";
import app from "./app.js";
import { connectDB, disconnectDB } from "./config/database.js";

const PORT = Number(process.env.PORT || 5000);
let server;

async function startServer() {
  await connectDB();
  server = app.listen(PORT, () => {
    console.log(`SpotBack API listening on http://localhost:${PORT}`);
  });
}

async function shutdown(signal) {
  console.log(`${signal} received. Shutting down SpotBack...`);
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await disconnectDB();
  process.exit(0);
}

process.on("SIGINT", () => void shutdown("SIGINT"));
process.on("SIGTERM", () => void shutdown("SIGTERM"));

startServer().catch(async (error) => {
  console.error("Could not start SpotBack API:", error.message);
  await disconnectDB().catch(() => {});
  process.exit(1);
});
