import { driver } from "../config/database.js";
import { GET_SKILL_GAP, GET_LEARNING_PATH } from "../queries/career.queries.js";

export async function getSkillGap(developerId: string, roleId: string) {
  const session = driver.session();

  try {
    const result = await session.run(GET_SKILL_GAP, {
      developerId,
      roleId,
    });

    if (result.records.length === 0) {
      return null;
    }

    const record = result.records[0];
    if (!record) return null;

    return {
      developer: {
        id: record.get("developerId"),
        name: record.get("developerName"),
      },

      role: {
        id: record.get("roleId"),
        name: record.get("roleName"),
      },

      currentSkills: record.get("currentSkills"),

      missingSkills: record.get("missingSkills"),
    };
  } finally {
    await session.close();
  }
}
export async function getLearningPath(developerId: string, roleId: string) {
  const session = driver.session();

  try {
    // 1. Get the skill gap
    const gapResult = await session.run(GET_SKILL_GAP, {
      developerId,
      roleId,
    });

    if (gapResult.records.length === 0) {
      return null;
    }

    const gapRecord = gapResult.records[0];
    if (!gapRecord) return null;
    const missingSkills = gapRecord.get("missingSkills");

    const missingSkillIds = missingSkills.map(
      (skill: { id: string }) => skill.id,
    );

    if (missingSkillIds.length === 0) {
      return {
        developer: {
          id: developerId,
          name: gapRecord.get("developerName"),
        },
        role: {
          id: roleId,
          name: gapRecord.get("roleName"),
        },
        learningPath: [],
      };
    }

    // 2. Find paths only to missing skills
    const result = await session.run(GET_LEARNING_PATH, {
      developerId,
      roleId,
      missingSkillIds,
    });

    // 3. Convert Neo4j records to normal objects
    const allPaths = result.records.map((record) => ({
      target: {
        id: record.get("targetId"),
        name: record.get("targetName"),
        category: record.get("targetCategory"),
      },

      start: {
        id: record.get("startId"),
        name: record.get("startName"),
      },

      path: record.get("pathNodes"),

      hops: record.get("hops").toNumber(),
    }));

    // 4. Keep only the shortest path for each missing skill
    const bestPaths = new Map<string, any>();

    for (const item of allPaths) {
      const existing = bestPaths.get(item.target.id);

      if (!existing || item.hops < existing.hops) {
        bestPaths.set(item.target.id, item);
      }
    }

    // 5. Return the final result
    return {
      developer: {
        id: developerId,
        name: gapRecord.get("developerName"),
      },

      role: {
        id: roleId,
        name: gapRecord.get("roleName"),
      },

      learningPath: Array.from(bestPaths.values()),
    };
  } finally {
    await session.close();
  }
}
