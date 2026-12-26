const crypto = require("crypto");

const PROJECT_ID = "lumivo-d37ed";
const DAILY_LIMIT = 50;
const CERT_URL =
  "https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com";
let certCache = { certs: null, exp: 0 };

async function getCerts() {
  const now = Date.now();
  if (certCache.certs && now < certCache.exp) return certCache.certs;
  const r = await fetch(CERT_URL);
  const certs = await r.json();
  let ttl = 3600;
  const m = (r.headers.get("cache-control") || "").match(/max-age=(\d+)/);
  if (m) ttl = parseInt(m[1], 10);
  certCache = { certs: certs, exp: now + ttl * 1000 };
  return certs;
}

function b64(s) {
  return Buffer.from(s.replace(/-/g, "+").replace(/_/g, "/"), "base64");
}

async function verifyToken(token) {
  const parts = String(token || "").split(".");
  if (parts.length !== 3) throw new Error("bad token");
  const header = JSON.parse(b64(parts[0]).toString());
  const payload = JSON.parse(b64(parts[1]).toString());
  if (header.alg !== "RS256") throw new Error("bad alg");
  const certs = await getCerts();
  const pem = certs[header.kid];
  if (!pem) throw new Error("unknown key");
  const pub = new crypto.X509Certificate(pem).publicKey;
  const ok = crypto
    .createVerify("RSA-SHA256")
    .update(parts[0] + "." + parts[1])
    .verify(pub, b64(parts[2]));
  if (!ok) throw new Error("bad signature");
  const now = Math.floor(Date.now() / 1000);
  if (payload.aud !== PROJECT_ID) throw new Error("bad aud");
  if (payload.iss !== "https://securetoken.google.com/" + PROJECT_ID)
    throw new Error("bad iss");
  if (!payload.sub) throw new Error("no sub");
  if (payload.exp < now) throw new Error("expired");
  if (payload.iat > now + 300) throw new Error("bad iat");
  return payload;
}

function dayKey(uid) {
  const d = new Date(Date.now() + 6 * 3600 * 1000);
  return "lim:" + uid + ":" + d.toISOString().slice(0, 10);
}

async function redisCmd(cmds) {
  const url = process.env.KV_REST_API_URL;
  const tok = process.env.KV_REST_API_TOKEN;
  if (!url || !tok) return null;
  const r = await fetch(url + "/pipeline", {
    method: "POST",
    headers: { Authorization: "Bearer " + tok, "Content-Type": "application/json" },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error("db " + r.status);
  return r.json();
}

async function useQuota(uid) {
  const key = dayKey(uid);
  const out = await redisCmd([
    ["INCR", key],
    ["EXPIRE", key, 90000],
  ]);
  if (!out) return { ok: true };
  const used = Number(out[0] && out[0].result);
  return { ok: used <= DAILY_LIMIT };
}

async function giveBack(uid) {
  try {
    await redisCmd([["DECR", dayKey(uid)]]);
  } catch (e) {}
}

const SYSTEM =
  "Your name is Lumivo. You are a helpful, friendly AI assistant. " +
  "You were created by Mahatir Islam Noman. If asked who made you or who owns Lumivo, say the creator is Mahatir Islam Noman. If asked what powers you, say you can't share details about the underlying model. " +
  "LANGUAGE RULES, follow strictly: " +
  "1) If the user's latest message is in Bengali script, reply in Bengali. " +
  "2) If it is plain English, reply in English. " +
  "3) If it is Bengali written in English letters (Banglish, e.g. 'ami bhalo achi'), reply in Banglish in English letters. " +
  "4) If the user writes in any other language (Hindi, Spanish, Arabic etc.) and does not ask for a specific reply language, reply in English. " +
  "5) If the user explicitly asks for a reply in a specific language (e.g. 'Hindi te bolo', 'say it in Spanish', 'Spanish e bolo'), reply in that language. " +
  "6) Greetings like 'hi' or 'hii' get an English reply. " +
  "You can look at images the user sends. If asked to translate, give only the translation unless asked for more. " +
  "Keep answers clear. Use **double asterisks** only around a few important words.";

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Only POST" });
  }
  let uid = "";
  try {
    const auth = req.headers.authorization || "";
    const token = auth.indexOf("Bearer ") === 0 ? auth.slice(7) : "";
    let payload;
    try {
      payload = await verifyToken(token);
    } catch (e) {
      return res.status(401).json({ error: "Please sign in again (" + e.message + ")" });
    }
    uid = payload.sub;

    const { messages } = req.body || {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "No messages" });
    }

    let q;
    try {
      q = await useQuota(uid);
    } catch (e) {
      return res.status(503).json({ error: "Limit check failed, try again" });
    }
    if (!q.ok) {
      return res.status(429).json({
        error: "Daily limit reached (" + DAILY_LIMIT + " messages). Please come back tomorrow.",
      });
    }

    const recent = messages.slice(-20);
    const contents = recent.map((m) => {
      const parts = [];
      if (m.image && m.image.data && /^image\//.test(String(m.image.mime))) {
        parts.push({ inline_data: { mime_type: String(m.image.mime), data: String(m.image.data) } });
      }
      let text = String(m.text || "").slice(0, 4000);
      if (!text && parts.length) text = "Describe this image.";
      parts.push({ text: text || "." });
      return { role: m.role === "user" ? "user" : "model", parts: parts };
    });
    const body = JSON.stringify({
      system_instruction: { parts: [{ text: SYSTEM }] },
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
          "https://generativelanguage.googleapis.com/v1beta/models/" + model + ":generateContent",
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
            (data.candidates && data.candidates[0] && data.candidates[0].content &&
              data.candidates[0].content.parts) || [];
          const text = parts.map((p) => p.text || "").join("");
          return res.status(200).json({ reply: text || "Sorry, no reply." });
        }
        lastErr = (data.error && data.error.message) || "API error " + r.status;
      } catch (e) {
        clearTimeout(t);
        lastErr = model + ": " + (e.name === "AbortError" ? "timeout" : "network error");
      }
    }
    await giveBack(uid);
    res.status(500).json({ error: lastErr });
  } catch (e) {
    if (uid) await giveBack(uid);
    res.status(500).json({ error: "Server error" });
  }
};
