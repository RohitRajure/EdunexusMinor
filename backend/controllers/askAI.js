import dotenv from "dotenv";
dotenv.config();

import Groq from "groq-sdk";
import multer from "multer";
import { extractTextFromFile } from "./fileAI.js";

const upload = multer({ dest: "uploads/" });
export const uploadMiddleware = upload.single("file");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const askAI = async (req, res) => {
  try {
    const message = req.body.message || "";
    const file = req.file;

    let finalPrompt = message;

    if (file) {
      const fileText = await extractTextFromFile(file);
      finalPrompt = `
The user uploaded a file.
Extracted content:
${fileText}

User question:
${message}
`;
    }

    const result = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: process.env.MAIN_SYSTEM_PROMPT,
        },
        {
          role: "user",
          content: finalPrompt,
        },
      ],
    });

    res.json({
      reply: result.choices[0].message.content,
    });
  } catch (err) {
    console.error("File AI Error:", err);
    res.json({
      reply: "⚠️ Unable to process file right now.",
    });
  }
};
