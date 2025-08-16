import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

import express from "express";
import cors from "cors";
import multer from "multer";

const port = 3000;
const app = express();

app.use(cors());
app.use(express.json());

// The client gets the API key from the environment variable `GEMINI_API_KEY`.
const ai = new GoogleGenAI({});

// Route
app.post("/chat", async (req, res) => {
    if (!req.body) {
        return res.status(400).json({ error: "Body is required" });
    }

    if (!req.body.prompt) {
        return res.status(400).json({ error: "Prompt is required" });
    }

    const { prompt } = req.body;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
        });
        return res.json({ text: response.text });
    } catch (error) {
        console.error("Error generating content:", error);
        res.status(500).json({ error: "Failed to generate content" });
    }
});

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
