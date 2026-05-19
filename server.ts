import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  if (!process.env.GEMINI_API_KEY) {
    console.error("WARNING: GEMINI_API_KEY is not set. AI Lifeline will not work.");
  }

  app.use(express.json());

  // API Route for Lifeline: Ask the AI
  app.post("/api/lifeline/ask-ai", async (req, res) => {
    const { question, options, category } = req.body;

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `You are an expert in the "Who Wants to Be a Billionaire" game. 
        A player is asking for your help with a question in the category of ${category}.
        
        Question: ${question}
        Options:
        A) ${options[0]}
        B) ${options[1]}
        C) ${options[2]}
        D) ${options[3]}
        
        Provide a brief, helpful explanation and suggest which answer you think is correct. 
        Be professional and encouraging, but remember you are a simulated expert.`,
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini API Error:", error);
      res.status(500).json({ error: "Failed to get AI assistant response." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
