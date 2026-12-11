import "dotenv/config";
import mongoose from "mongoose";
import User from "./models/User.js";
import connectDB from "./config/db.js";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const ADMIN_NAME = process.env.ADMIN_NAME || "DSAC Admin";

async function seedAdmin() {
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) {
    console.error(
      "Set ADMIN_EMAIL and ADMIN_PASSWORD in backend/.env before running this script.",
    );
    process.exit(1);
  }
  if (ADMIN_PASSWORD.length < 6) {
    console.error("ADMIN_PASSWORD must be at least 6 characters long.");
    process.exit(1);
  }

  await connectDB();

  const existing = await User.findOne({ email: ADMIN_EMAIL.toLowerCase() });
  if (existing) {
    // Promote the existing account to admin.
    existing.role = "admin";
    await existing.save();
    console.log(`✅ User "${ADMIN_EMAIL}" promoted to admin.`);
  } else {
    const admin = new User({
      name: ADMIN_NAME,
      email: ADMIN_EMAIL.toLowerCase(),
      password: ADMIN_PASSWORD, // hashed by the pre-save hook
      role: "admin",
      college: "Vasavi College of Engineering",
    });
    await admin.save();
    console.log(`✅ Admin user created for ${ADMIN_EMAIL}.`);
  }

  await mongoose.disconnect();
  process.exit(0);
}

seedAdmin().catch((err) => {
  console.error("❌ Error seeding admin:", err.message);
  process.exit(1);
});
