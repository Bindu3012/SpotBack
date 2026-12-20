import express from "express";
import cors from "cors";
import helmet from "helmet";
import mongoose from "mongoose";
import itemRoutes from "./routes/itemRoutes.js";
import { notFound } from "./middleware/notFound.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim());

app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: "10kb" }));

app.get("/api/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;
  return res.status(200).json({
    success: true,
    message: "SpotBack API is running",
    database: databaseConnected ? "connected" : "disconnected",
  });
});

app.use("/api/items", itemRoutes);
app.use(notFound);
app.use(errorHandler);

export default app;
