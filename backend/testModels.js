import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.GEMINI_API_KEY;

const listModels = async () => {
  try {
    const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${API_KEY}`;

    const response = await fetch(url);
    const data = await response.json();

    console.log("Available Models:\n");
    if (!data.models) {
      console.log("No models found. API key may be invalid.");
      console.log(data);
      return;
    }

    data.models.forEach((model) => console.log(model.name));
  } catch (error) {
    console.error("Error listing models:", error);
  }
};

listModels();
