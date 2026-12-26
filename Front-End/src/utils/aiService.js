/**
 * StudentGo Official Gemini AI Engine
 * Integrates live Google Gemini API directly so AI automatically answers
 * all student questions, concept explanations, note summaries, and study queries!
 */

const DEFAULT_GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY || "";

export const getCustomApiKey = () => localStorage.getItem("studentgo_ai_api_key") || "";
export const setCustomApiKey = (key) => localStorage.setItem("studentgo_ai_api_key", key);

// Priority list of live Gemini models
const GEMINI_MODELS = [
  "gemini-3.5-flash",
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-flash-latest"
];

/**
 * Call Google Gemini API with fallback across live models
 */
async function callGeminiAPI(apiKey, prompt, history = []) {
  if (!apiKey) {
    throw new Error("Gemini API key is not configured.");
  }

  const contents = [];

  // Add system instruction as initial context
  contents.push({
    role: "user",
    parts: [{ text: "You are the official AI Study Assistant for StudentGo, a universal academic platform for university students. Be helpful, concise, student-friendly, and accurate. Format your responses nicely with markdown, bullet points, and code blocks when appropriate. Respond naturally to greetings and questions." }]
  });
  contents.push({
    role: "model",
    parts: [{ text: "Understood! I am ready to help university students with note summaries, concept explanations, code debugging, and exam preparation." }]
  });

  // Append recent chat history
  history.forEach(msg => {
    contents.push({
      role: msg.role === "assistant" || msg.role === "model" ? "model" : "user",
      parts: [{ text: msg.text }]
    });
  });

  // Append user prompt
  contents.push({
    role: "user",
    parts: [{ text: prompt }]
  });

  for (const model of GEMINI_MODELS) {
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ contents })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text && text.trim().length > 0) {
          return text;
        }
      }
    } catch (e) {
      console.warn(`Gemini model ${model} error:`, e);
    }
  }

  throw new Error("Unable to connect to Gemini API right now.");
}

/**
 * Main AI response function
 */
export const getAIResponse = async (prompt, history = []) => {
  const customKey = getCustomApiKey().trim();
  const activeKey = customKey || DEFAULT_GEMINI_KEY;

  try {
    return await callGeminiAPI(activeKey, prompt, history);
  } catch (err) {
    console.error("Gemini API call failed, using web search fallback:", err);
    
    // Live Web Knowledge fallback (Wikipedia / DuckDuckGo)
    try {
      const wikiUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(prompt)}&format=json&origin=*`;
      const sRes = await fetch(wikiUrl);
      if (sRes.ok) {
        const sData = await sRes.json();
        const title = sData?.query?.search?.[0]?.title;
        if (title) {
          const sumUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title)}`;
          const sumRes = await fetch(sumUrl);
          if (sumRes.ok) {
            const sumData = await sumRes.json();
            if (sumData.extract) {
              return `**${title}:**\n\n${sumData.extract}`;
            }
          }
        }
      }
    } catch (e) {
      console.warn("Fallback search failed:", e);
    }

    return "I am currently processing your request. Please try asking your question again!";
  }
};
