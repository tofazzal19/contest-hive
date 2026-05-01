import mongoose from "mongoose";

const submissionSchema = new mongoose.Schema({
  contestId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Contest",
    required: true,
  },
  userName: String,
  userEmail: String,
  submissionText: String, // links, description, etc.
  status: {
    type: String,
    default: "pending", // pending | winner | rejected
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Submission", submissionSchema);