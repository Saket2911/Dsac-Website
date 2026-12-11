import { Router } from "express";
import { signup, login } from "../controllers/authController.js";
import { rateLimit } from "../middleware/rateLimit.js";

const router = Router();

// Slow brute-force attempts on login and mass signups.
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 30 });

router.post("/signup", authLimiter, signup);
router.post("/login", authLimiter, login);

export default router;
