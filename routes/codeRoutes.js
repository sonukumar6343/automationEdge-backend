import express from "express";
import codeController from "../controllers/codeController.js";
import { validateGeneration } from "../middleware/validator.js";

const router = express.Router();

// POST /api/generate - Generate code
router.post("/generate", validateGeneration, codeController.generateCode);

// GET /api/history - Get generation history
router.get("/history", codeController.getHistory);

// POST /api/seed-languages - Seed languages (development only)
router.post("/seed-languages", codeController.seedLanguages);

export default router;
