const mongoose = require("mongoose");

const MoodSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
  mood: {
    type: String,
    enum: ["happy", "sad", "stressed", "calm", "angry"],
  },
  note: String,
  date: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("Mood", MoodSchema);