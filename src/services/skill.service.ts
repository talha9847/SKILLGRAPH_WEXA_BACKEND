import { driver } from "../config/database.js";
import { GET_SKILL_GRAPH } from "../queries/skill.queries.js";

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
