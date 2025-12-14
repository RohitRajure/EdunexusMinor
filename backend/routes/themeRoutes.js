import express from "express";
import Theme from "../models/Theme.js";

const router = express.Router();

// GET theme settings
router.get("/", async (req, res) => {
  let theme = await Theme.findOne();

  // If theme does not exist, create default
  if (!theme) {
    theme = new Theme({});
    await theme.save();
  }
  res.json(theme);
});

// UPDATE theme
router.post("/", async (req, res) => {
  const { mode, palette, autoNight } = req.body;

  let theme = await Theme.findOne();
  if (!theme) theme = new Theme({});

  if (mode) theme.mode = mode;
  if (palette) theme.palette = palette;
  if (typeof autoNight === "boolean") theme.autoNight = autoNight;

  theme.updatedAt = new Date();
  await theme.save();

  res.json(theme);
});

export default router;
