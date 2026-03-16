const Mood = require("../models/Mood");

exports.addMood = async (req, res) => {
  try {
    const { userId, mood, note } = req.body;

    const newMood = new Mood({ userId, mood, note });

    await newMood.save();

    res.json(newMood);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMoods = async (req, res) => {
  try {
    const moods = await Mood.find({ userId: req.params.userId });

    res.json(moods);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};