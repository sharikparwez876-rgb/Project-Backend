
import express from "express";

import {
  generateBrief,
  saveBrief,
  getBriefs,
  getBriefById,
  updateBrief
} from "../controllers/briefController.js";

const router = express.Router();

router.post("/generate", generateBrief);

router.post("/save", saveBrief);

router.get("/", getBriefs);

router.get("/:id", getBriefById);

router.put("/:id", updateBrief);

export default router;
