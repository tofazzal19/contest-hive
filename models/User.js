import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  photo: String,

  role: {
    type: String,
    enum: ["user", "creator", "admin"],
    default: "user"
  },

  // ✅ IMPORTANT: wins field
  wins: {
    type: Number,
    default: 0
  }

}, { timestamps: true });

export default mongoose.model("User", userSchema);