const express = require("express");
const router = express.Router();
const moodController = require("../controllers/moodController");

router.post("/add", moodController.addMood);
router.get("/:userId", moodController.getMoods);

module.exports = router;