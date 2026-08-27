import { Router } from "express";
import {
  getSkillGapController,
  getLearningPathController,
} from "../controllers/career.controller.js";

const router = Router();

router.get(
  "/developers/:developerId/roles/:roleId/gaps",
  getSkillGapController,
);

router.get(
  "/developers/:developerId/roles/:roleId/learning-path",
  getLearningPathController,
);
export default router;
