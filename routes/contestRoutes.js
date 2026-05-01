// 📁 server/routes/contestRoutes.js

import express from "express";
import Contest from "../models/Contest.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// ✅ CREATE CONTEST (Creator)
router.post("/", verifyToken, async (req, res) => {
  const contest = await Contest.create({
    ...req.body,
    creatorId: req.user.id
  });

  res.send(contest);
});

// GET ALL APPROVED CONTESTS
router.get("/", async (req, res) => {
  try {
    const contests = await Contest.find({ status: "approved" });
    res.status(200).json(contests);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ ⭐ GET SINGLE CONTEST (VERY IMPORTANT)
// GET SINGLE CONTEST
router.get("/:id", async (req, res) => {
  try {
    const contest = await Contest.findById(req.params.id);
    res.json(contest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


export default router;