import express from "express";
import { askAI, uploadMiddleware } from "../controllers/askAI.js";

const router = express.Router();

router.post("/ask-ai", uploadMiddleware, askAI);

export default router;
