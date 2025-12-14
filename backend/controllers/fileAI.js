import fs from "fs";
import { createRequire } from "module";

const require = createRequire(import.meta.url);
const pdfParse = require("pdf-parse");

export const extractTextFromFile = async (file) => {
  // PDF file
  if (file.mimetype === "application/pdf") {
    const buffer = fs.readFileSync(file.path);
    const data = await pdfParse(buffer);

    return data.text.slice(0, 3000); // limit text for AI
  }

  // Image file
  if (file.mimetype.startsWith("image/")) {
    return "User uploaded an image. Please analyze and explain the visible content.";
  }

  return "Unsupported file type.";
};
