import express from "express";
import User from "../models/User.js";

const router = express.Router();

// GET LEADERBOARD
router.get("/", async (req, res) => {
  try {
    const users = await User.find()
      .sort({ wins: -1 })
      .select("Name Email Wins"); // ✅ important

    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;