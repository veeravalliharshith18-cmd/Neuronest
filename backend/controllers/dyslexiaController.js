const TestResult = require("../models/TestResult");

exports.submitTest = async (req, res) => {
  try {
    const { userId, score } = req.body;

    let level = "Low";

    if (score < 40) level = "High Risk";
    else if (score < 70) level = "Moderate Risk";

    const result = new TestResult({
      userId,
      score,
      difficultyLevel: level,
      recommendations:
        "Practice phonics exercises and reading aloud daily.",
    });

    await result.save();

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getResults = async (req, res) => {
  try {
    const results = await TestResult.find({ userId: req.params.userId });

    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};