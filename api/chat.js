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
    const contents = recent.map((m) => {
      const parts = [];
      if (m.image && m.image.data && /^image\//.test(String(m.image.mime))) {
        parts.push({
          inline_data: { mime_type: String(m.image.mime), data: String(m.image.data) },
        });
      }
      let text = String(m.text || "").slice(0, 4000);
      if (!text && parts.length) text = "Describe this image.";
      parts.push({ text: text || "." });
      return { role: m.role === "user" ? "user" : "model", parts: parts };
    });
    const body = JSON.stringify({
      system_instruction: {
        parts: [
          {
            text: "Your name is Lumivo. You are a helpful, friendly AI assistant. Always reply in the same language the user writes in. You can look at images the user sends. If asked to translate, translate accurately and give only the translation unless asked for more. Keep answers clear.",
          },
        ],
      },
      contents: contents,
    });
    const models = [
      "gemini-3.5-flash-lite",
      "gemini-3.1-flash-lite",
      "gemini-2.5-flash-lite",
      "gemini-3.5-flash",
    ];
    let lastErr = "No model available";
    for (const model of models) {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 8000);
      try {
        const r = await fetch(
          "https://generativelanguage.googleapis.com/v1beta/models/" +
            model +
            ":generateContent",
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": process.env.GEMINI_API_KEY,
            },
            body: body,
            signal: ctrl.signal,
          }
        );
        const data = await r.json();
        clearTimeout(t);
        if (r.ok) {
          const parts =
            (data.candidates &&
              data.candidates[0] &&
              data.candidates[0].content &&
              data.candidates[0].content.parts) ||
            [];
          const text = parts.map((p) => p.text || "").join("");
          return res.status(200).json({ reply: text || "Sorry, no reply." });
        }
        lastErr =
          (data.error && data.error.message) || "API error " + r.status;
      } catch (e) {
        clearTimeout(t);
        lastErr =
          model + ": " + (e.name === "AbortError" ? "timeout" : "network error");
      }
    }
    res.status(500).json({ error: lastErr });
  } catch (e) {
    res.status(500).json({ error: "Server error" });
  }
};
