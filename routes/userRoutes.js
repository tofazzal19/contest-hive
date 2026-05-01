import express from "express";
import Contest from "../models/Contest.js";
import { verifyToken, verifyRole } from "../middleware/auth.js";

const router = express.Router();

// JOIN CONTEST
router.post("/join/:id", verifyToken, verifyRole("user"), async (req, res) => {

  const contest = await Contest.findById(req.params.id);

  contest.participants += 1;
  contest.participantsList.push({
    userId: req.user.id
  });

  await contest.save();

  res.send({ message: "Joined contest" });
});

router.post("/join/:id", verifyToken, verifyRole("user"), async (req, res) => {

  const contest = await Contest.findById(req.params.id);

  const alreadyJoined = contest.participantsList.find(
    p => p.userId === req.user.id
  );

  if (alreadyJoined) {
    return res.status(400).send("Already joined");
  }

  contest.participants += 1;

  contest.participantsList.push({
    userId: req.user.id
  });

  await contest.save();

  res.send({ message: "Joined contest" });
});

export default router;