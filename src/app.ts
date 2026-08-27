import express from "express";
import cors from "cors";
import developerRoutes from "./routes/developer.routes.js";
import skillRoutes from "./routes/skill.routes.js";
import jobRoleRoutes from "./routes/job-role.routes.js";
import careerRoutes from "./routes/career.routes.js";
import projectRoutes from "./routes/project.routes.js";
const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    success: true,
    message: "SkillGraph API is running",
  });
});
app.use("/api/developers", developerRoutes);
app.use("/api/skills", skillRoutes);
app.use("/api/job-roles", jobRoleRoutes);
app.use("/api/career", careerRoutes);
app.use("/api/projects", projectRoutes);
export default app;
