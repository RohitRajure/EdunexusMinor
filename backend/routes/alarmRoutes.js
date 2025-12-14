import express from "express";
import Alarm from "../models/Alarm.js";

const router = express.Router();

// GET alarms
router.get("/", async (req, res) => {
  const alarms = await Alarm.find().sort({ createdAt: -1 });
  res.json(alarms);
});

// ADD new alarm
router.post("/", async (req, res) => {
  const { time, label } = req.body;

  const newAlarm = new Alarm({
    time,
    label,
    active: true
  });

  await newAlarm.save();
  res.json(newAlarm);
});

// TOGGLE alarm on/off
router.put("/:id", async (req, res) => {
  const alarm = await Alarm.findById(req.params.id);
  alarm.active = !alarm.active;
  await alarm.save();
  res.json(alarm);
});

// DELETE alarm
router.delete("/:id", async (req, res) => {
  await Alarm.findByIdAndDelete(req.params.id);
  res.json({ message: "Alarm Deleted" });
});

export default router;
