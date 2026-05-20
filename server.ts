import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { createClient } from "@supabase/supabase-js";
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

// Initialize Supabase Client
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_ANON_KEY || '';
const supabase = (supabaseUrl && supabaseKey) ? createClient(supabaseUrl, supabaseKey) : null;

async function startServer() {
  const app = express();
  const PORT = 3000;

  if (!process.env.GEMINI_API_KEY) {
    console.error("WARNING: GEMINI_API_KEY is not set. AI Lifeline will not work.");
  }

  if (!supabase) {
    console.error("WARNING: Supabase credentials are not set. Database features will not work.");
  }

  app.use(express.json());

  // API Route for Lifeline: Ask the AI
  app.post("/api/lifeline/ask-ai", async (req, res) => {
    const { question, options, category } = req.body;

    let attempts = 0;
    const maxAttempts = 3;

    while (attempts < maxAttempts) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `أنت خبير في لعبة "من سيربح المليار".
          يطلب منك اللاعب المساعدة في سؤال من فئة ${category}.
          
          السؤال: ${question}
          الخيارات:
          أ) ${options[0]}
          ب) ${options[1]}
          ج) ${options[2]}
          د) ${options[3]}
          
          قدم شرحاً موجزاً ومفيداً واقترح الإجابة التي تعتقد أنها صحيحة.
          كن مهنياً ومشجعاً، وتذكر أنك خبير افتراضي.`,
        });

        return res.json({ text: response.text });
      } catch (error: any) {
        attempts++;
        if (error.status === 503 && attempts < maxAttempts) {
          console.log(`Gemini busy (503), retrying attempt ${attempts}...`);
          await new Promise(resolve => setTimeout(resolve, 1000 * attempts));
          continue;
        }
        console.error("Gemini API Error:", error);
        const message = error.status === 503 
          ? "The AI is currently experience high demand. Please try again in a moment."
          : "Failed to get AI assistant response.";
        return res.status(error.status || 500).json({ error: message });
      }
    }
  });

  // API Route to parse questions from text
  app.post("/api/parse-questions", async (req, res) => {
    const { text } = req.body;

    if (!text) {
      return res.status(400).json({ error: "No text provided" });
    }

    let attempts = 0;
    const maxAttempts = 2;

    while (attempts < maxAttempts) {
      try {
        const response = await ai.models.generateContent({
          model: "gemini-3-flash-preview",
          contents: `Extract trivia questions from the provided text and format them into a JSON array compatible with a 'Who Wants to Be a Billionaire' game. 
          Each question must have:
          - a unique ID
          - a category (one of: رياضيات, فيزياء, كيمياء, أحياء, عام)
          - a difficulty level (1 to 30)
          - the question text
          - an array of exactly 4 options
          - the zero-based index of the correct answer (0-3)

          Text to parse:
          ${text}`,
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  category: { type: Type.STRING },
                  difficulty: { type: Type.INTEGER },
                  text: { type: Type.STRING },
                  options: { 
                    type: Type.ARRAY, 
                    items: { type: Type.STRING }
                  },
                  correctAnswer: { type: Type.INTEGER }
                },
                required: ["id", "category", "difficulty", "text", "options", "correctAnswer"]
              }
            }
          }
        });

        const questions = JSON.parse(response.text);
        return res.json(questions);
      } catch (error: any) {
        attempts++;
        if (error.status === 503 && attempts < maxAttempts) {
          console.log(`Gemini busy (503) during parsing, retrying...`);
          await new Promise(resolve => setTimeout(resolve, 2000));
          continue;
        }
        console.error("Gemini API Error during parsing:", error);
        const message = error.status === 503 
          ? "The AI service is temporarily overloaded. Please try uploading the PDF again in a minute."
          : "Failed to parse questions from text.";
        return res.status(error.status || 500).json({ error: message });
      }
    }
  });

  // Supabase Leaderboard Routes
  app.get("/api/leaderboard", async (req, res) => {
    if (!supabase) return res.json([]); // Return empty list instead of error if not configured

    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order('score', { ascending: false })
        .limit(10);

      if (error) {
        if (
          error.code === 'PGRST116' || 
          error.message?.includes('does not exist') || 
          error.message?.includes('schema cache')
        ) {
          return res.json([]); // Table doesn't exist yet or schema is stale
        }
        throw error;
      }
      res.json(data || []);
    } catch (error: any) {
      if (!error.message?.includes('schema cache') && !error.message?.includes('does not exist')) {
        console.error("Supabase Leaderboard Fetch Error:", error.message);
      }
      res.json([]); // Silently return empty list on fetch error
    }
  });

  app.post("/api/leaderboard", async (req, res) => {
    if (!supabase) return res.status(503).json({ error: "Supabase not configured" });

    const { player_name, score } = req.body;
    try {
      const { data, error } = await supabase
        .from('leaderboard')
        .insert([{ player_name, score }])
        .select();

      if (error) throw error;
      res.json(data ? data[0] : {});
    } catch (error: any) {
      console.error("Supabase Leaderboard Update Error:", error.message);
      res.status(500).json({ error: "Could not save your score. Make sure the 'leaderboard' table exists in Supabase." });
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
