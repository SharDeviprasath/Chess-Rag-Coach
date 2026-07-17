import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { games, getCosineSimilarity, searchKeywordGames, ChessGame } from "./src/data/games";
import { createServer as createViteServer } from "vite";

// Load environment variables
dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with telemetry and standard safety checks
let ai: GoogleGenAI | null = null;
let gameVectors: number[][] | null = null;
let isEmbeddingInitialized = false;

if (process.env.GEMINI_API_KEY) {
  try {
    ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
    console.log("Gemini SDK initialized successfully.");
  } catch (err) {
    console.error("Error initializing Gemini SDK:", err);
  }
} else {
  console.warn("GEMINI_API_KEY is not defined. Running in keyword-fallback mode.");
}

// Pre-calculate vector embeddings for our chess game database at startup
async function loadGameEmbeddings() {
  if (!ai) {
    console.warn("Skipping embeddings load: Gemini SDK not initialized.");
    return;
  }
  try {
    console.log("Generating vector embeddings for chess games...");
    const textsToEmbed = games.map(game => game.summaryText);
    
    // Batch call for all games' summaries
    const response = await ai.models.embedContent({
      model: "text-embedding-004",
      contents: textsToEmbed,
    });

    if (response.embeddings && response.embeddings.length === games.length) {
      gameVectors = response.embeddings.map(e => e.values);
      isEmbeddingInitialized = true;
      console.log(`Successfully generated vector embeddings for all ${games.length} games!`);
    } else {
      console.error("Unexpected embedding response format:", response);
    }
  } catch (err) {
    console.error("Failed to pre-compute game embeddings:", err);
  }
}

// Trigger initial embeddings load in the background (non-blocking)
loadGameEmbeddings();

// API Endpoints
app.get("/api/games", (req, res) => {
  res.json({ games });
});

app.post("/api/rag/query", async (req, res) => {
  const { query } = req.body;
  if (!query || typeof query !== "string") {
    return res.status(400).json({ error: "Query string is required" });
  }

  let retrieved: (ChessGame & { distance: number; similarity: number })[] = [];
  let method: "semantic" | "keyword" = "keyword";

  try {
    if (ai && isEmbeddingInitialized && gameVectors) {
      // 1. Generate query embedding
      const queryEmbeddingResponse = await ai.models.embedContent({
        model: "text-embedding-004",
        contents: query,
      });

      const anyResp = queryEmbeddingResponse as any;
      const queryVector = anyResp.embedding?.values || anyResp.embeddings?.values || anyResp.embeddings?.[0]?.values;

      if (queryVector) {
        // 2. Compute similarities with all games
        retrieved = games.map((game, idx) => {
          const similarity = getCosineSimilarity(queryVector, gameVectors![idx]);
          // distance = 1 - cosine similarity, matching the L2 concept (lower is closer)
          return {
            ...game,
            similarity,
            distance: 1 - similarity,
          };
        });

        // Sort by similarity descending
        retrieved.sort((a, b) => b.similarity - a.similarity);
        method = "semantic";
      }
    }
  } catch (err) {
    console.error("Error running semantic vector search, falling back to keyword search:", err);
  }

  // Fallback to keyword search if semantic search didn't run or failed
  if (retrieved.length === 0) {
    const keywordResults = searchKeywordGames(query);
    retrieved = keywordResults.map(g => ({
      ...g,
      similarity: g.similarity,
      distance: 1 - g.similarity,
    }));
    method = "keyword";
  }

  const top5 = retrieved.slice(0, 5);

  // 3. Construct Chess Coach RAG Prompt and call Gemini 3.5 Flash
  let explanation = "";
  try {
    if (ai) {
      const context = top5.map((g, idx) => `
Game ${idx + 1}:
- Date: ${g.date}
- Event: ${g.event}
- White: ${g.white} (Rating: ${g.white === "karatebaby" ? g.sharveshRating : g.opponentRating})
- Black: ${g.black} (Rating: ${g.black === "karatebaby" ? g.sharveshRating : g.opponentRating})
- Sharvesh played as: ${g.sharveshColor}
- Sharvesh's result: ${g.sharveshResult}
- Opening: ${g.opening}
- Score/Result: ${g.result}
- Moves: ${g.moves}
- Coach's Annotations: ${g.notes}
`).join("\n---\n");

      const systemPrompt = `
You are Chess Coach Gemini, an encouraging, friendly, yet deeply analytical chess coach and Grandmaster advising Sharvesh (who plays online as "karatebaby").
Your goal is to answer the user's question about Sharvesh's chess games using the retrieved context from his database.

Here are the retrieved top matches from Sharvesh's database matching the query:
${context}

User Question: "${query}"

Please provide a comprehensive and engaging coaching response.
Guidelines:
1. Refer directly to the retrieved matches. Address Sharvesh by name or refer to him as "you" or "Sharvesh".
2. Analyze specific chess openings, pawn structures, and key tactical themes in the moves.
3. Be professional, detailed, and clear. Avoid generic summaries.
4. Format your output beautifully in Markdown. Do not reveal technical terms like "RAG", "FAISS", "cosine similarity", "index", or "database query". Act as if these games are part of your long-term memory of coaching Sharvesh.
5. If the retrieved games are not perfectly aligned with the user query, explain the connection in a helpful, coaching way.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: systemPrompt,
      });

      explanation = response.text || "I was unable to generate a coaching review at this time.";
    } else {
      explanation = generateStaticExplanation(query, top5);
    }
  } catch (err) {
    console.error("Error generating coaching analysis with Gemini:", err);
    explanation = generateStaticExplanation(query, top5);
  }

  res.json({
    explanation,
    retrievedGames: top5,
    method,
  });
});

// Beautiful grandmaster-style static fallback if Gemini API is offline/not configured
function generateStaticExplanation(query: string, topGames: ChessGame[]): string {
  if (topGames.length === 0) {
    return `### ♟️ Welcome to Chess Coach Gemini!

I am currently running in offline preview mode because the **GEMINI_API_KEY** is not configured or is offline.

To search and get real-time Grandmaster coaching analysis:
1. Please add your **GEMINI_API_KEY** via the **Settings > Secrets** panel in the AI Studio UI.
2. The system will automatically enable full semantic vector search and custom AI game reviews!

In the meantime, feel free to browse the games database or select any chess game to step through the moves interactively!`;
  }

  const gameSummaries = topGames.map((g, i) => `
**Game ${i + 1}: Against ${g.opponent} (${g.opponentRating}) as ${g.sharveshColor}**
- **Date**: ${g.date} | **Opening**: ${g.opening} | **Result**: ${g.sharveshResult}
- **Coach Notes**: ${g.notes}
- **Moves**: \`${g.moves.split(" ").slice(0, 10).join(" ")}...\`
`).join("\n");

  return `### ♟️ Chess Coach Gemini (Offline Preview)

I am currently running in **offline preview mode** because a **GEMINI_API_KEY** is not configured. 

However, my RAG (Retrieval-Augmented Generation) keyword index was able to find **${topGames.length} matching chess games** in Sharvesh's database for your query: *"${query}"*:

${gameSummaries}

---
#### 💡 Coach's Recommendation:
*To activate full Grandmaster analysis, please add your **GEMINI_API_KEY** in the AI Studio **Settings > Secrets** panel. Once activated, I will write highly detailed tactical analyses of your Sicilian positions, pawn storm timings, and endgame blockades!*`;
}

// Vite integration & Production static serving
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
