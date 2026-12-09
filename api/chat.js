module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST" });
  }
  try {
    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "No messages" });
    }
    const recent = messages.slice(-20);
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-latest:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [
              {
                text: "Your name is Lumivo. You are a helpful, friendly AI assistant. Always reply in the same language the user writes in. Keep answers clear.",
              },
            ],
          },
          contents: recent.map((m) => ({
            role: m.role === "user" ? "user" : "model",
            parts: [{ text: String(m.text).slice(0, 4000) }],
          })),
        }),
      }
    );
    const data = await r.json();
    if (!r.ok) {
      return res
        .status(500)
        .json({ error: (data.error && data.error.message) || "API error" });
    }
    const parts =
      (data.candidates &&
        data.candidates[0] &&
        data.candidates[0].content &&
        data.candidates[0].content.parts) ||
      [];
    const text = parts.map((p) => p.text || "").join("");
    res.status(200).json({ reply: text || "Sorry, no reply." });
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
};
