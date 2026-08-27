import { Router } from "express";
import {
  getDeveloperSkillsController,
  getDeveloperProjectsController,
} from "../controllers/developer.controller.js";

const router = Router();

router.get("/:id/skills", getDeveloperSkillsController);
router.get("/:id/projects", getDeveloperProjectsController);
export default router;
