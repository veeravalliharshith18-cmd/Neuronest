const mongoose = require("mongoose");

const TestResultSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: false
  },
  score: Number,
  difficultyLevel: String,
  recommendations: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model("TestResult", TestResultSchema);