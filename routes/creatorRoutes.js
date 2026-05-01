import express from "express";
import Contest from "../models/Contest.js";
import { verifyToken, verifyRole } from "../middleware/auth.js";
import User from "../models/User.js";

const router = express.Router();

// MY CONTESTS
router.get("/", verifyToken, verifyRole("creator"), async (req, res) => {
  const contests = await Contest.find({ creatorId: req.user.id });
  res.send(contests);
});

// DELETE CONTEST (only pending)
router.delete("/:id", verifyToken, verifyRole("creator"), async (req, res) => {
  const contest = await Contest.findById(req.params.id);

  if (contest.status !== "pending") {
    return res.status(400).send("Cannot delete after approval");
  }

  await Contest.findByIdAndDelete(req.params.id);
  res.send({ message: "Deleted" });
});
router.patch("/winner/:contestId", verifyToken, verifyRole("creator"), async (req, res) => {

  const { userId } = req.body;

  const contest = await Contest.findById(req.params.contestId);

  contest.winner = { userId };

  await contest.save();

  // ✅ increase win count
  await User.findByIdAndUpdate(userId, {
    $inc: { wins: 1 }
  });

  res.send({ message: "Winner declared" });
});

export default router;