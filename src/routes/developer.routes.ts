import { Router } from "express";
import {
  getDeveloperSkillsController,
  getDeveloperProjectsController,
  getDeveloperProfileController,
} from "../controllers/developer.controller.js";

const router = Router();

router.get("/:id/skills", getDeveloperSkillsController);
router.get("/:id/projects", getDeveloperProjectsController);
router.get("/:developerId/profile", getDeveloperProfileController);
export default router;
