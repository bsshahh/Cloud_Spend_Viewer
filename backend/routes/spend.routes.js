import { Router } from "express";
import { getSpendData } from "../controller/spend.controller.js";

const router = Router();

// GET /api/spend
router.get("/", getSpendData);

export default router;
