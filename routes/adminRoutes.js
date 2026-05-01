import express from "express";
import User from "../models/User.js";
import Contest from "../models/Contest.js";
import { verifyToken, verifyRole } from "../middleware/auth.js";

const router = express.Router();

// GET ALL USERS
router.get("/users", verifyToken, verifyRole("admin"), async (req, res) => {
  const users = await User.find();
  res.send(users);
});

// UPDATE USER ROLE
router.patch("/users/:id", verifyToken, verifyRole("admin"), async (req, res) => {
  const { role } = req.body;

  const updated = await User.findByIdAndUpdate(
    req.params.id,
    { role },
    { new: true }
  );

  res.send(updated);
});

// GET ALL CONTESTS
router.get("/contests", verifyToken, verifyRole("admin"), async (req, res) => {
  const contests = await Contest.find();
  res.send(contests);
});

// APPROVE / REJECT / DELETE
router.patch("/contests/:id", verifyToken, verifyRole("admin"), async (req, res) => {
  const { status } = req.body;

  const updated = await Contest.findByIdAndUpdate(
    req.params.id,
    { status },
    { new: true }
  );

  res.send(updated);
});

router.delete("/contests/:id", verifyToken, verifyRole("admin"), async (req, res) => {
  await Contest.findByIdAndDelete(req.params.id);
  res.send({ message: "Deleted" });
});
router.get("/users", verifyToken, verifyRole("admin"), async (req, res) => {

  const page = parseInt(req.query.page) || 1;
  const limit = 10;

  const users = await User.find()
    .skip((page - 1) * limit)
    .limit(limit);

  const total = await User.countDocuments();

  res.send({
    users,
    total
  });
});

export default router;