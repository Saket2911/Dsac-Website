import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";
import helmet from "helmet";
import morgan from "morgan";

import apiRouter from "./routes/apiRouter.js";
import { startDailyQuestionJob } from "./cronJobs/dailyQuestionCron.js";
import connectDB from "./config/db.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure uploads directory exists (local development only)
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const app = express();

// Behind Vercel / reverse proxies, so req.secure and req.ip are correct.
app.set("trust proxy", 1);

// Security and logging middleware
app.use(
  helmet({
    crossOriginResourcePolicy: false, // Allow cross-origin images
  }),
);
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

// CORS: allow same-origin requests, localhost during development, and any
// explicit origins listed in CORS_ORIGINS (comma separated).
const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  if (origin) {
    let originHost = "";
    try {
      originHost = new URL(origin).host;
    } catch {
      originHost = "";
    }
    const isSameHost = originHost === req.headers.host;
    const isLocal = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
    const isAllowed = isSameHost || isLocal || allowedOrigins.includes(origin);

    if (isAllowed) {
      res.setHeader("Access-Control-Allow-Origin", origin);
      res.setHeader("Vary", "Origin");
      res.setHeader("Access-Control-Allow-Credentials", "true");
      res.setHeader(
        "Access-Control-Allow-Methods",
        "GET,POST,PUT,DELETE,OPTIONS",
      );
      res.setHeader(
        "Access-Control-Allow-Headers",
        "Content-Type, Authorization",
      );
    }
  }

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }
  next();
});

// Health checks do not need the database.
app.get("/", (_req, res) => {
  res.json({ message: "DSAC Backend API is running", version: "1.0.0" });
});
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Serverless DB connection middleware
app.use(async (_req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("Database connection error in middleware:", error.message);
    res.status(500).json({
      message:
        "Database connection failed. Check MONGODB_URI and the MongoDB Atlas allowlist.",
    });
  }
});

// Static files
app.use("/uploads", express.static(uploadsDir));

// Routes
app.use("/api", apiRouter);

// Unknown API route
app.use("/api", (_req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Centralized error handler
app.use((err, _req, res, _next) => {
  console.error(`[Error] ${err.message}`);
  if (err.code === "LIMIT_FILE_SIZE") {
    return res
      .status(400)
      .json({ message: "Image is too large. The maximum size is 5 MB." });
  }
  const status = err.status || err.statusCode || 500;
  res.status(status).json({
    message: status === 500 ? "Internal server error" : err.message,
  });
});

const port = Number(process.env.PORT) || 3001;

// On Vercel, cron jobs do not run while the function is asleep. Only start
// the scheduler for a long-running local server.
if (process.env.NODE_ENV !== "production") {
  startDailyQuestionJob();
  app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });
}

export default app;
