import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

// Start Interview
app.post("/api/start-interview", async (req, res) => {
  try {
    const role = req.body.role || "Frontend Developer";
    const experience = req.body.experience || "Fresher";

    const prompt = `
You are an experienced HR interviewer.

Candidate Role: ${role}
Experience: ${experience}

Start the interview.

Ask ONLY ONE interview question.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      sessionId: Date.now().toString(),
      question: response.text,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: err.message
    });
  }
});

// Next Question
app.post("/api/message", async (req, res) => {

  try {

    const { userText } = req.body;

    const prompt = `
You are an HR interviewer.

Candidate Answer:

${userText}

Give a short feedback.

Then ask ONLY ONE next interview question.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      reply: response.text,
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      error: err.message
    });

  }

});

app.get("/", (req, res) => {
  res.send("Backend Running...");
});

app.listen(PORT, () => {
  console.log(`Server Running on http://localhost:${PORT}`);
});