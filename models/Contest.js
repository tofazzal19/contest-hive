// 📁 server/models/Contest.js

import mongoose from "mongoose";

const contestSchema = new mongoose.Schema(
  {
    name: String,
    image: String,
    description: String,
    price: Number,
    prize: Number,
    type: String,
    deadline: Date,
    creatorId: String,

    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },

    participants: {
      type: Number,
      default: 0,
    },

    participantsList: [
      {
        userId: String,
        email: String,
      },
    ],

    submissions: [
      {
        userId: String,
        text: String,
        createdAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    winner: {
      userId: String,
      name: String,
      email: String,
      photo: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Contest", contestSchema);