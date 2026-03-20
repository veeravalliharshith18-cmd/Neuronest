const express = require("express");
const router = express.Router();
const dyslexiaController = require("../controllers/dyslexiaController");

router.post("/submit-test", dyslexiaController.submitTest);
router.get("/results/:userId", dyslexiaController.getResults);

module.exports = router;