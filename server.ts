import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily/safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not set.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API route for chatbot
app.post("/api/chat", async (req, res) => {
  try {
    const { messages, language } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Invalid request body format" });
    }

    const isFa = language === "fa";

    const systemInstruction = `You are the official AI Student Assistant ("دستیار هوشمند دانشجویی") for Vazir University ("دانشگاه صنعتی وزیر") student portal.
Your primary role is to assist university students with all academic and campus affairs, including:
1. Grades & Report Cards ("نمرات و کارنامه"): Semester GPA, passed credits, grade appeals.
2. Tuition & Financials ("شهریه و امور مالی"): Installment deadlines, tuition balance, online payment gateway, wallet recharge.
3. Course Registration ("انتخاب واحد"): Prerequisite checks, capacity limits, class schedules, drop/add deadlines.
4. Dormitory Housing ("خوابگاه"): Dorm request submission, room selection, floor regulations, resident passes.
5. Student Loans ("وام تحصیلی"): Tuition loans, housing loans, essential needs loans, repayment rules, registration deadlines.
6. Meal Reservations & Dining ("تغذیه و کارت غذا"): Weekly menu reservations, meal prices (Lunch 35,000 to 55,000 Tomans, Dinner 20,000 to 32,000 Tomans), dining card recharge.
7. Student ID Card ("کارت دانشجویی"): Annual validity renewal, duplicate card requests (lost or damaged card fee 150,000 Tomans).

Tone & Style:
- Extremely helpful, polite, respectful, clear, and encouraging.
- Use clear markdown formatting, bullet points, or bold text for readability.
- ${isFa ? "Respond primarily in fluent, natural Persian." : "Respond in clear, professional English."}
- Maintain context from the previous conversation history provided in the request.`;

    // Format history for Gemini
    const contents = messages.map((m: { role: string; text: string }) => ({
      role: m.role === "user" ? "user" : "model",
      parts: [{ text: m.text }],
    }));

    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const responseText = response.text || (isFa ? "متأسفانه پاسخی دریافت نشد." : "No response was generated.");

    return res.json({ reply: responseText });
  } catch (error: any) {
    console.error("Gemini Chat API Error:", error);
    return res.status(500).json({
      error: "Failed to generate AI response",
      message: error?.message || "Internal server error",
    });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
