import type { Request, Response } from "express";
import { getSkillGraph, getSkillById } from "../services/skill.service.js";

export async function getSkillGraphController(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { id } = req.params as { id: string };

    if (!id) {
      res.status(400).json({
        success: false,
        message: "Skill ID is required",
      });

      return;
    }

    const graph = await getSkillGraph(id);

    if (!graph) {
      res.status(404).json({
        success: false,
        message: "Skill not found",
      });

      return;
    }

    res.json({
      success: true,
      data: graph,
    });
  } catch (error) {
    console.error("Failed to get skill graph:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch skill graph",
    });
  }
}

export const getSkillByIdController = async (req: Request, res: Response) => {
  try {
    const { skillId } = req.params as { skillId: string };

    const skill = await getSkillById(skillId);

    if (!skill) {
      return res.status(404).json({
        success: false,
        message: "Skill not found",
      });
    }

    return res.json({
      success: true,
      data: skill,
    });
  } catch (error) {
    console.error("Error fetching skill:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch skill",
    });
  }
};
