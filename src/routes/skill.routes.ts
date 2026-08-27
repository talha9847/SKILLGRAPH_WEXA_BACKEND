import { Router } from "express";
import { getSkillGraphController } from "../controllers/skill.controller.js";

const router = Router();

router.get("/:id/graph", getSkillGraphController);

export default router;
