import type { Request, Response } from "express";
import { getSkillGap, getLearningPath } from "../services/career.service.js";

export async function getSkillGapController(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { developerId, roleId } = req.params as {
      developerId: string;
      roleId: string;
    };

    if (!developerId || !roleId) {
      res.status(400).json({
        success: false,
        message: "Developer ID and Role ID are required",
      });

      return;
    }

    const result = await getSkillGap(developerId, roleId);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "Developer or role not found",
      });

      return;
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Failed to calculate skill gap:", error);

    res.status(500).json({
      success: false,
      message: "Failed to calculate skill gap",
    });
  }
}

export async function getLearningPathController(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { developerId, roleId } = req.params as {
      developerId: string;
      roleId: string;
    };

    if (!developerId || !roleId) {
      res.status(400).json({
        success: false,
        message: "Developer ID and Role ID are required",
      });

      return;
    }

    const result = await getLearningPath(developerId, roleId);

    if (!result) {
      res.status(404).json({
        success: false,
        message: "Developer or role not found",
      });

      return;
    }

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Failed to calculate learning path:", error);

    res.status(500).json({
      success: false,
      message: "Failed to calculate learning path",
    });
  }
}
