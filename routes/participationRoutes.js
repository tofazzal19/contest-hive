import express from "express";
import Participation from "../models/Participation.js";
import Contest from "../models/Contest.js";

const router = express.Router();

// REGISTER (PAYMENT SIMULATION)
router.post("/register", async (req, res) => {
  try {
    const { userEmail, contestId } = req.body;

    // 🔴 Prevent duplicate
    const exists = await Participation.findOne({ userEmail, contestId });
    if (exists) {
      return res.status(400).json({ message: "Already registered!" });
    }

    // ✅ Save participation
    const participation = new Participation({ userEmail, contestId });
    await participation.save();

    // ✅ Increase participants count
    await Contest.findByIdAndUpdate(contestId, {
      $inc: { participants: 1 },
    });

    res.json({ message: "Registration successful!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;