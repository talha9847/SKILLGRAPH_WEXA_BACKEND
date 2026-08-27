import { driver } from "../config/database.js";
import {
  GET_DEVELOPER_SKILLS,
  GET_DEVELOPER_PROJECTS,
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
