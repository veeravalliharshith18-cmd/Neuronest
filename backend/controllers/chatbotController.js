exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    let reply = "I'm here to support you.";

    if (message.includes("stress"))
      reply = "Try taking a deep breath. Short breaks can help reduce stress.";

    if (message.includes("sad"))
      reply =
        "It's okay to feel sad sometimes. Talking to someone you trust can help.";

    if (message.includes("happy"))
      reply = "That's wonderful to hear! Keep doing what makes you happy.";

    res.json({ reply });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};