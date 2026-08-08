import { GoogleGenAI, Type } from "@google/genai";
import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";

const app = express();
app.use(express.json({ limit: "10mb" }));

// Initialize Gemini Client with standard headers
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Endpoint: Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// Schema for Email AI Deep Analysis
const emailAnalysisSchema = {
  type: Type.OBJECT,
  properties: {
    summary: {
      type: Type.OBJECT,
      properties: {
        tldr: { type: Type.STRING, description: "A concise 1-sentence TL;DR of the email." },
        keyPoints: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "List of 3-5 crucial key takeaways or bullet points."
        },
        executiveSummary: { type: Type.STRING, description: "A 2-3 sentence executive briefing." }
      },
      required: ["tldr", "keyPoints", "executiveSummary"]
    },
    priority: {
      type: Type.OBJECT,
      properties: {
        level: { type: Type.STRING, description: "Must be 'High', 'Medium', or 'Low'." },
        urgencyScore: { type: Type.NUMBER, description: "Urgency score from 0 (lowest) to 100 (highest)." },
        reasoning: { type: Type.STRING, description: "Explanation for why this priority level was assigned." },
        flags: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Keywords or reasons driving priority (e.g., SLA Breach, Hard Deadline)."
        }
      },
      required: ["level", "urgencyScore", "reasoning", "flags"]
    },
    tasksAndDeadlines: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Action item description." },
          assignee: { type: Type.STRING, description: "Who is responsible for this task." },
          dueDate: { type: Type.STRING, description: "Extracted deadline or date string if present." },
          urgency: { type: Type.STRING, description: "'High', 'Medium', or 'Low'." }
        },
        required: ["title", "urgency"]
      },
      description: "Actionable tasks and deadlines extracted from email."
    },
    meetingEvents: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Proposed meeting or event title." },
          date: { type: Type.STRING, description: "Meeting date (e.g., YYYY-MM-DD or descriptive)." },
          time: { type: Type.STRING, description: "Time of day." },
          duration: { type: Type.STRING, description: "Duration (e.g. 30 mins)." },
          locationOrLink: { type: Type.STRING, description: "Meeting link, room, or location." },
          attendees: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        },
        required: ["title"]
      },
      description: "Extracted meeting requests, calendar invites, or scheduled discussions."
    },
    security: {
      type: Type.OBJECT,
      properties: {
        isSpamOrPhishing: { type: Type.BOOLEAN, description: "True if suspicious or dangerous spam/phishing." },
        riskScore: { type: Type.NUMBER, description: "Risk score from 0 (completely safe) to 100 (dangerous)." },
        riskLevel: { type: Type.STRING, description: "'Safe', 'Suspicious', or 'Dangerous'." },
        warningFlags: {
          type: Type.ARRAY,
          items: { type: Type.STRING },
          description: "Specific security threat indicators found in the email."
        },
        analysisDetails: { type: Type.STRING, description: "Detailed security audit rationale." }
      },
      required: ["isSpamOrPhishing", "riskScore", "riskLevel", "warningFlags", "analysisDetails"]
    },
    sentiment: {
      type: Type.OBJECT,
      properties: {
        emotionalTone: { type: Type.STRING, description: "Primary emotional tone (e.g., Urgent, Polite, Frustrated, Professional)." },
        score: { type: Type.NUMBER, description: "Sentiment score from -1.0 (extremely negative) to 1.0 (extremely positive)." },
        keyPhrases: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        },
        communicationAdvice: { type: Type.STRING, description: "Tip on how to best respond given this tone." }
      },
      required: ["emotionalTone", "score", "keyPhrases", "communicationAdvice"]
    },
    smartReplies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          label: { type: Type.STRING, description: "Short 2-4 word summary label of this reply option." },
          tone: { type: Type.STRING, description: "'Professional', 'Direct', 'Polite Decline', 'Request Info', or 'Enthusiastic'." },
          content: { type: Type.STRING, description: "Full draft reply body." }
        },
        required: ["label", "tone", "content"]
      },
      description: "3 diverse context-aware reply options."
    },
    followUpReminder: {
      type: Type.OBJECT,
      properties: {
        recommended: { type: Type.BOOLEAN },
        timeframe: { type: Type.STRING, description: "Suggested delay (e.g. In 2 days, Next Monday)." },
        suggestedDate: { type: Type.STRING },
        reason: { type: Type.STRING }
      },
      required: ["recommended", "timeframe", "reason"]
    },
    language: {
      type: Type.OBJECT,
      properties: {
        detectedLanguage: { type: Type.STRING },
        isEnglish: { type: Type.BOOLEAN },
        englishTranslation: { type: Type.STRING, description: "Full English translation if not originally in English." }
      },
      required: ["detectedLanguage", "isEnglish"]
    }
  },
  required: [
    "summary",
    "priority",
    "tasksAndDeadlines",
    "meetingEvents",
    "security",
    "sentiment",
    "smartReplies",
    "followUpReminder",
    "language"
  ]
};

// Endpoint: Deep Email Analysis
app.post("/api/analyze-email", async (req, res) => {
  try {
    const { subject, body, senderName, senderEmail, recipient } = req.body;

    if (!body || !subject) {
      return res.status(400).json({ error: "Missing subject or email body for analysis." });
    }

    const prompt = `Analyze the following incoming email thoroughly as an expert AI Email Assistant.
Sender Name: ${senderName || "Unknown"}
Sender Email: ${senderEmail || "Unknown"}
Recipient: ${recipient || "me@company.com"}
Subject: ${subject}

Body:
"""
${body}
"""

Instructions:
1. Provide a crisp TL;DR, 3-5 bullet points, and an executive summary.
2. Evaluate Priority Level (High/Medium/Low) based on real urgency, SLA commitments, deadlines, or monetary impact.
3. Extract ALL tasks and deadlines into structured objects with assignee and urgency.
4. Extract any meeting requests, calendar events, or time proposals.
5. Perform a rigorous Spam & Phishing Security Audit. Flag mismatched domains, urgent scare tactics, unauthorized wire transfers, suspicious links, credential harvesting, or fake login portals.
6. Analyze sentiment, emotional tone, and give practical communication advice.
7. Generate 3 smart, distinct, ready-to-send reply options (e.g. Professional, Request Info/Clarification, Direct/Enthusiastic or Polite Decline).
8. Determine if a follow-up reminder is recommended.
9. Detect language and provide an accurate English translation if the email is not in English.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: emailAnalysisSchema,
        temperature: 0.2
      }
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Empty response received from Gemini model.");
    }

    const parsedData = JSON.parse(resultText);
    
    // Enrich tasks with unique IDs
    if (Array.isArray(parsedData.tasksAndDeadlines)) {
      parsedData.tasksAndDeadlines = parsedData.tasksAndDeadlines.map((t: any, idx: number) => ({
        id: `task-gen-${Date.now()}-${idx}`,
        completed: false,
        ...t
      }));
    }

    // Enrich smart replies with unique IDs
    if (Array.isArray(parsedData.smartReplies)) {
      parsedData.smartReplies = parsedData.smartReplies.map((sr: any, idx: number) => ({
        id: `sr-gen-${Date.now()}-${idx}`,
        ...sr
      }));
    }

    parsedData.analyzedAt = new Date().toISOString();

    res.json({ success: true, analysis: parsedData });
  } catch (error: any) {
    console.error("Error in /api/analyze-email:", error);
    res.status(500).json({
      error: error.message || "Failed to analyze email with Gemini API."
    });
  }
});

// Endpoint: Generate Custom Reply / Refine Draft
app.post("/api/generate-custom-reply", async (req, res) => {
  try {
    const { subject, body, senderName, tone, length, customInstructions, targetLanguage } = req.body;

    const prompt = `You are an executive AI email drafting assistant. Draft a personalized, highly effective email response.

Original Email Context:
Sender: ${senderName || "Colleague"}
Subject: ${subject}
Original Message:
"${body}"

User Preferences for Reply:
- Desired Tone: ${tone || "Professional"}
- Desired Length: ${length || "Concise"}
- Custom Instructions / Specific Points to Include: ${customInstructions || "Respond appropriately to all questions and action items."}
- Output Language: ${targetLanguage || "Same language as original email"}

Instructions:
Generate ONLY the body of the reply email. Make it polished, polite, clear, and well-formatted without place-holder brackets if possible (or fill with realistic context). Do not include any meta commentary.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        temperature: 0.5
      }
    });

    const replyText = response.text || "";
    res.json({ success: true, replyText: replyText.trim() });
  } catch (error: any) {
    console.error("Error in /api/generate-custom-reply:", error);
    res.status(500).json({ error: error.message || "Failed to generate custom reply." });
  }
});

async function startServer() {
  const PORT = 3000;

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`AI Email Assistant Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
