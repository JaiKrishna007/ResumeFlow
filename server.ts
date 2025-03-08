import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { requireAuth, AuthRequest } from "./src/middleware/auth.ts";
import { db } from "./src/db/index.ts";
import { reports, users } from "./src/db/schema.ts";
import { getOrCreateUser } from "./src/db/users.ts";
import { eq, desc, and } from "drizzle-orm";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
dotenv.config({ override: true });

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "50mb" }));

// Login / sync user
app.post("/api/auth/sync", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) return;
    const user = await getOrCreateUser(req.user.uid, req.user.email || "");
    res.json({ user });
  } catch (error: any) {
    console.error("Sync user error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Analyze Resume using Gemini
app.post("/api/analyze", requireAuth, async (req: AuthRequest, res) => {
  try {
    const { fileContent, mimeType, jobDescriptions } = req.body;
    if (!fileContent) {
      res.status(400).json({ error: "No file content provided" });
      return;
    }
    
    if (!process.env.GEMINI_API_KEY) {
      res.status(500).json({ error: "Gemini API key is not configured" });
      return;
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3.1-flash-lite",
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Analyze the provided resume document${jobDescriptions && jobDescriptions.length > 0 ? ` against the following job descriptions:\n${jobDescriptions.join("\n")}\n` : ""} and provide a structured JSON response evaluating its quality.
Return ONLY valid JSON with this exact structure:
{
  "candidateName": "string (extract from resume, or 'Unknown Candidate')",
  "resumeTitle": "string (extract from resume, or 'Professional Resume')",
  "overallScore": number (0-100),
  "atsScore": number (0-100),
  "keywordScore": number (0-100),
  "structureScore": number (0-100),
  "readabilityScore": number (0-100),
  "toneScore": number (0-100),
  "sentimentScore": number (0-100),
  "quantificationScore": number (0-100),
  "keywords": {
    "found": ["string"],
    "missing": ["string"]
  },
  "atsChecks": {
    "passed": ["string"],
    "failed": ["string"]
  },
  "languageExamples": [
    {
      "weak": "string (example of weak language found)",
      "strong": "string (suggested strong alternative)"
    }
  ],
  "skillScores": [
    {
      "skill": "string",
      "score": number (0-100)
    }
  ],
  "generalTips": {
    "formatting": ["string"],
    "content": ["string"],
    "tailoring": ["string"]
  }
}`
            },
            {
              inlineData: {
                data: fileContent,
                mimeType: mimeType || 'application/pdf'
              }
            }
          ]
        }
      ],
      config: {
        temperature: 0.2,
        responseMimeType: "application/json"
      }
    });

    const resultText = response.text || "";
    // Clean up potential markdown code block formatting
    const jsonMatch = resultText.match(/```(?:json)?\n?([\s\S]*?)```/) || [null, resultText];
    const jsonString = (jsonMatch[1] || resultText).trim();
    let analysis;
    try {
        analysis = JSON.parse(jsonString);
    } catch (e) {
        console.error("JSON parse error", e, "Raw output:", resultText);
        res.status(500).json({ error: "Failed to parse AI response", raw: resultText });
        return;
    }
    res.json(analysis);
  } catch (error: any) {
    console.error("Gemini analysis error:", error);
    let details = error.message || error.toString();
    if (details.includes("API key not valid")) {
      details = "Invalid Gemini API Key. Please update your API key in the environment variables / settings.";
    }
    res.status(500).json({ error: "Failed to analyze resume", details });
  }
});

// Save report
app.post("/api/reports", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) return;
    const { fileName, analysis } = req.body;
    
    const userRecord = await getOrCreateUser(req.user.uid, req.user.email || "");

    const newReport = await db.insert(reports).values({
      userId: userRecord.id,
      fileName,
      analysis
    }).returning();

    res.json(newReport[0]);
  } catch (error: any) {
    console.error("Save report error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Get reports
app.get("/api/reports", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) return;
    const userRecord = await getOrCreateUser(req.user.uid, req.user.email || "");
    
    const userReports = await db.select()
      .from(reports)
      .where(eq(reports.userId, userRecord.id))
      .orderBy(desc(reports.createdAt));

    res.json(userReports);
  } catch (error: any) {
    console.error("Fetch reports error:", error);
    res.status(500).json({ error: error.message });
  }
});

// Delete report
app.delete("/api/reports/:id", requireAuth, async (req: AuthRequest, res) => {
  try {
    if (!req.user) {
      console.log("DELETE report: User not authenticated");
      return;
    }
    const userRecord = await getOrCreateUser(req.user.uid, req.user.email || "");
    const reportId = parseInt(req.params.id as string);
    console.log(`DELETE report requested for ID: ${reportId}, User ID: ${userRecord.id}`);

    const deleteResult = await db.delete(reports)
      .where(and(eq(reports.id, reportId), eq(reports.userId, userRecord.id)))
      .returning();

    console.log("DELETE report query successful, deleted records:", deleteResult);
    res.json({ success: true, deleted: deleteResult });
  } catch (error: any) {
    console.error("Delete report error in backend:", error);
    res.status(500).json({ error: error.message });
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
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
