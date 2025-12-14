import express from "express";
import {
  saveCertificate,
  verifyCertificate,
} from "../controllers/certificateController.js";

const router = express.Router();

router.post("/issue", saveCertificate);
router.get("/verify/:id", verifyCertificate);

export default router;
