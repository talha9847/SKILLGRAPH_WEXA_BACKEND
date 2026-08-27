import { Router } from "express";
import {
  getSkillGraphController,
  getSkillByIdController,
} from "../controllers/skill.controller.js";

const router = Router();

router.get("/:id/graph", getSkillGraphController);
router.get("/:skillId", getSkillByIdController);
export default router;
