import type { Request, Response } from "express";
import {
  getDeveloperSkills,
  getDeveloperProjects,
  getDeveloperProfile,
} from "../services/developer.service.js";

export async function getDeveloperSkillsController(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Developer ID is required",
      });

      return;
    }

    const skills = await getDeveloperSkills(id);

    res.json({
      success: true,
      data: skills,
    });
  } catch (error) {
    console.error("Failed to get developer skills:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch developer skills",
    });
  }
}

export async function getDeveloperProjectsController(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Developer ID is required",
      });

      return;
    }

    const projects = await getDeveloperProjects(id);

    res.json({
      success: true,
      data: projects,
    });
  } catch (error) {
    console.error("Failed to get developer projects:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch developer projects",
    });
  }
}
export const getDeveloperProfileController = async (
  req: Request,
  res: Response,
) => {
  try {
    const { developerId } = req.params as { developerId: string };

    const profile = await getDeveloperProfile(developerId);

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: "Developer not found",
      });
    }

    return res.json({
      success: true,
      data: profile,
    });
  } catch (error) {
    console.error("Error fetching developer profile:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch developer profile",
    });
  }
};
