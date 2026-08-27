import { Router } from "express";

import {
  getDeveloperProjectsController,
  getProjectDetailsController,
} from "../controllers/project.controller.js";

const router = Router();

router.get("/developers/:developerId", getDeveloperProjectsController);
router.get("/:projectId", getProjectDetailsController);
export default router;
