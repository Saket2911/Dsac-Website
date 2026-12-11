import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { getJwtSecret } from "../utils/jwt.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const generateToken = (userId) => {
  return jwt.sign({ userId }, getJwtSecret(), { expiresIn: "7d" });
};

export const signup = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      college,
      leetcodeId,
      codeforcesId,
      codechefId,
      hackerrankId,
    } = req.body || {};

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim().toLowerCase() : "";

    if (!cleanName || !cleanEmail || !password) {
      return res
        .status(400)
        .json({ message: "Name, email, and password are required" });
    }
    if (cleanName.length < 2) {
      return res
        .status(400)
        .json({ message: "Name must be at least 2 characters long" });
    }
    if (!EMAIL_PATTERN.test(cleanEmail)) {
      return res
        .status(400)
        .json({ message: "Enter a valid email address" });
    }
    if (typeof password !== "string" || password.length < 6) {
      return res
        .status(400)
        .json({ message: "Password must be at least 6 characters long" });
    }

    const existingUser = await User.findOne({ email: cleanEmail });
    if (existingUser) {
      return res
        .status(400)
        .json({ message: "User with this email already exists" });
    }

    const user = new User({
      name: cleanName,
      email: cleanEmail,
      password,
      college: typeof college === "string" ? college.trim() : "",
      platformIds: {
        leetcodeId: leetcodeId || "",
        codeforcesId: codeforcesId || "",
        codechefId: codechefId || "",
        hackerrankId: hackerrankId || "",
      },
    });
    await user.save();

    const token = generateToken(user._id);
    res.status(201).json({
      message: "User created successfully",
      token,
      user,
    });
  } catch (error) {
    console.error("Signup error:", error);
    if (error.code === 11000) {
      return res.status(400).json({ message: "Email already registered" });
    }
    if (error.name === "ValidationError") {
      const first = Object.values(error.errors)[0];
      return res
        .status(400)
        .json({ message: first?.message || "Invalid signup details" });
    }
    res.status(500).json({ message: "Server error during signup" });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email and password are required" });
    }

    const user = await User.findOne({
      email: String(email).trim().toLowerCase(),
    });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const isMatch = await user.comparePassword(String(password));
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = generateToken(user._id);
    res.json({
      message: "Login successful",
      token,
      user,
    });
  } catch (error) {
    console.error("Login error:", error);
    res.status(500).json({ message: "Server error during login" });
  }
};
