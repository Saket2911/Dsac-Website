import mongoose from "mongoose";

// In serverless environments, we cache the DB connection across invocations
// to prevent creating a new pool for every request.
let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const connectDB = async () => {
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI;

    if (!uri) {
      if (process.env.NODE_ENV === "production") {
        throw new Error("MONGODB_URI is not set");
      }
      console.warn(
        "⚠️  MONGODB_URI is not set. Using local MongoDB at mongodb://localhost:27017/dsac",
      );
    }

    const opts = {
      bufferCommands: false,
      serverSelectionTimeoutMS: 5000,
    };

    console.log("Connecting to MongoDB...");
    cached.promise = mongoose
      .connect(uri || "mongodb://localhost:27017/dsac", opts)
      .then((mongooseInstance) => {
        console.log("✅ MongoDB connected successfully");
        return mongooseInstance;
      })
      .catch((err) => {
        console.error("❌ MongoDB connection failed:", err.message);
        cached.promise = null;
        throw err;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
};

export default connectDB;
