import {
  GET_DEVELOPER_PROJECTS,
  GET_PROJECT_DETAILS,
} from "../queries/project.query.js";

import { driver } from "../config/database.js";
export const getDeveloperProjects = async (developerId: string) => {
  const session = driver.session();
  const result = await session.run(GET_DEVELOPER_PROJECTS, {
    developerId,
  });

  return result.records.map((record) => ({
    id: record.get("id"),
    name: record.get("name"),
    description: record.get("description"),
  }));
};

export const getProjectDetails = async (projectId: string) => {
  const session = driver.session();
  const result = await session.run(GET_PROJECT_DETAILS, {
    projectId,
  });

  if (result.records.length === 0) {
    return null;
  }

  const record = result.records[0];
  if (!record) return null;
  return {
    id: record.get("id"),
    name: record.get("name"),
    description: record.get("description"),

    skills: record
      .get("skills")
      .filter(
        (skill: { id: string | null; name: string | null }) =>
          skill.id !== null,
      ),

    technologies: record
      .get("technologies")
      .filter(
        (technology: { id: string | null; name: string | null }) =>
          technology.id !== null,
      ),
  };
};
