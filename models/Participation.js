import mongoose from "mongoose";

const participationSchema = new mongoose.Schema({
  userEmail: {
    type: String,
    required: true,
  },
  contestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Contest",
    required: true,
  },
  paymentStatus: {
    type: String,
    default: "paid",
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Participation", participationSchema);