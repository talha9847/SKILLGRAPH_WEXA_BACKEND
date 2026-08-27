import type { Request, Response } from "express";
import { getJobRoles } from "../services/job-role.service.js";

export async function getJobRolesController(
  _req: Request,
  res: Response,
): Promise<void> {
  try {
    const roles = await getJobRoles();

    res.json({
      success: true,
      data: roles,
    });
  } catch (error) {
    console.error("Failed to get job roles:", error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch job roles",
    });
  }
}
