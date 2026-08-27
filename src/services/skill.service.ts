import { driver } from "../config/database.js";
import { GET_SKILL_GRAPH, GET_SKILL_BY_ID } from "../queries/skill.queries.js";

export async function getSkillGraph(skillId: string) {
  const session = driver.session();

  try {
    const result = await session.run(GET_SKILL_GRAPH, {
      skillId,
    });

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];
    if (!record) return null;
    return {
      nodes: record.get("nodes"),
      relationships: record.get("relationships"),
    };
  } finally {
    await session.close();
  }
}

export const getSkillById = async (skillId: string) => {
  const session = driver.session();

  const result = await session.run(GET_SKILL_BY_ID, {
    skillId,
  });

  if (result.records.length === 0) {
    return null;
  }
  if (!result.records[0]) return null;

  return result.records[0].get("s").properties;
};
