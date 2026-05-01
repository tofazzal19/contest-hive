import express from "express";
import Contest from "../models/Contest.js";
import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// CREATE CONTEST (CREATOR)
router.post("/", verifyToken, async (req, res) => {
  const contest = await Contest.create({
    ...req.body,
    creatorId: req.user.id
  });

  res.send(contest);
});

// GET APPROVED CONTESTS
router.get("/", async (req, res) => {
  const contests = await Contest.find({ status: "approved" });
  res.send(contests);
});

// ADMIN APPROVE / REJECT
router.patch("/:id", verifyToken, async (req, res) => {
  const { status } = req.body;

  const updated = await Contest.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.send(updated);
});

export default router;