const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./db");

const dyslexiaRoutes = require("./routes/dyslexiaRoutes");
const chatbotRoutes = require("./routes/chatbotRoutes");

const app = express();

// Connect DB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/dyslexia", dyslexiaRoutes);
app.use("/api/chat", chatbotRoutes);

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});