import express from "express";
import Submission from "../models/Submission.js";
import User from "../models/User.js";

const router = express.Router();


// ✅ SUBMIT TASK
router.post("/submit", async (req, res) => {
  try {
    const submission = new Submission(req.body);
    await submission.save();
    res.json({ message: "Task submitted successfully!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ GET SUBMISSIONS (for creator)
router.get("/:contestId", async (req, res) => {
  try {
    const data = await Submission.find({
      contestId: req.params.contestId,
    });

    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// ✅ DECLARE WINNER
router.patch("/winner/:id", async (req, res) => {
  try {
    const submission = await Submission.findByIdAndUpdate(
      req.params.id,
      { status: "winner" },
      { new: true }
    );

    // 🔥 increase user win count
    await User.findOneAndUpdate(
      { email: submission.userEmail },
      { $inc: { wins: 1 } }
    );

    res.json(submission);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;