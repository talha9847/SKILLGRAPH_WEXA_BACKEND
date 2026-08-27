import { driver } from "../config/database.js";
import {
  GET_DEVELOPER_SKILLS,
  GET_DEVELOPER_PROJECTS,
  GET_DEVELOPER_PROFILE,
} from "../queries/developer.queries.js";

export async function getDeveloperSkills(developerId: string) {
  const session = driver.session();

  try {
    const result = await session.run(GET_DEVELOPER_SKILLS, {
      developerId,
    });

    return result.records.map((record) => ({
      id: record.get("id"),
      name: record.get("name"),
      category: record.get("category"),
      level: record.get("level"),
    }));
  } finally {
    await session.close();
  }
}

export async function getDeveloperProjects(developerId: string) {
  const session = driver.session();

  try {
    const result = await session.run(GET_DEVELOPER_PROJECTS, {
      developerId,
    });

    return result.records.map((record) => ({
      id: record.get("id"),
      name: record.get("name"),
      description: record.get("description"),
    }));
  } finally {
    await session.close();
  }
}

export const getDeveloperProfile = async (developerId: string) => {
  const session = driver.session();
  const result = await session.run(GET_DEVELOPER_PROFILE, {
    developerId,
  });

  if (result.records.length === 0) {
    return null;
  }

  const record = result.records[0];
  if (!record) return null;
  return {
    developerId: record.get("developerId"),
    developerName: record.get("developerName"),

    skills: record
      .get("skills")
      .filter((skill: { id: string | null }) => skill.id !== null),

    projects: record
      .get("projects")
      .filter((project: { id: string | null }) => project.id !== null),
  };
};
