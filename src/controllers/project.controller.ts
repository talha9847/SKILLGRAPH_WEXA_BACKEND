import type { Request, Response } from "express";
import {
  getDeveloperProjects,
  getProjectDetails,
} from "../services/project.service.js";

export const getDeveloperProjectsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { developerId } = req.params as { developerId: string };

    const projects = await getDeveloperProjects(developerId);

    return res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error("Error fetching developer projects:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch developer projects",
    });
  }
};

export const getProjectDetailsController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { projectId } = req.params as { projectId: string };

    const project = await getProjectDetails(projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found",
      });
    }

    return res.json({
      success: true,
      data: project,
    });
  } catch (error) {
    console.error("Error fetching project details:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch project details",
    });
  }
};
