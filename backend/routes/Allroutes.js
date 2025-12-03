import express from "express";
import spendRoutes from "./spend.routes.js";

const router=express.Router();

router.use("/spend",spendRoutes);

export default router;