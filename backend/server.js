import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { connectDatabase } from "./config/db.js";
import contactRoutes from "./routes/contact.js";
import inquiriesRoutes from "./routes/inquiries.js";
import noticesRoutes from "./routes/notices.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const PORT = process.env.PORT || 5000;

const allowedOrigins = process.env.CLIENT_ORIGIN
  ? process.env.CLIENT_ORIGIN.split(",")
      .map((s) => s.trim().replace(/\/+$/, ""))
      .filter(Boolean)
  : null;

app.use(
  cors({
    origin: allowedOrigins && allowedOrigins.length > 0 ? allowedOrigins : true,
    credentials: true,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    school: "Hillwoods Academy — Saket Nagar (3rd Branch)",
    database:
      mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.use("/api/notices", noticesRoutes);
app.use("/api/inquiries", inquiriesRoutes);
app.use("/api/contact", contactRoutes);

app.use((err, _req, res, _next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({ error: "Internal server error" });
});

async function start() {
  app.listen(PORT, () => {
    console.log(
      `Hillwoods Saket Nagar 3rd Branch API listening on http://localhost:${PORT}`
    );
  });

  try {
    await connectDatabase();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message);
    console.error(
      "Make sure MongoDB is running or set MONGODB_URI in backend/.env"
    );
  }
}

start();
