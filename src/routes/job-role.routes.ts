import { Router } from "express";
import { getJobRolesController } from "../controllers/job-role.controller.js";

const router = Router();

router.get("/", getJobRolesController);

export default router;
