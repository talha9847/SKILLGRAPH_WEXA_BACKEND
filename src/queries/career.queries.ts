export const GET_SKILL_GAP = `
  MATCH (d:Developer {id: $developerId})
  MATCH (role:JobRole {id: $roleId})

  OPTIONAL MATCH (d)-[:HAS_SKILL]->(current:Skill)

  OPTIONAL MATCH (role)-[:REQUIRES]->(required:Skill)

  WITH
    d,
    role,
    collect(DISTINCT current) AS currentSkills,
    collect(DISTINCT required) AS requiredSkills

  RETURN
    d.id AS developerId,
    d.name AS developerName,
    role.id AS roleId,
    role.name AS roleName,

    [skill IN currentSkills |
      {
        id: skill.id,
        name: skill.name,
        category: skill.category
      }
    ] AS currentSkills,

    [skill IN requiredSkills
      WHERE NOT skill IN currentSkills |
      {
        id: skill.id,
        name: skill.name,
        category: skill.category
      }
    ] AS missingSkills
`;

export const GET_LEARNING_PATH = `
  MATCH (d:Developer {id: $developerId})
  MATCH (role:JobRole {id: $roleId})

  MATCH (role)-[:REQUIRES]->(target:Skill)

  WITH d, target
  WHERE target.id IN $missingSkillIds

  MATCH (d)-[:HAS_SKILL]->(start:Skill)

  MATCH path = shortestPath(
    (start)-[:RELATED_TO|PREREQUISITE_FOR*1..5]-(target)
  )

  RETURN DISTINCT
    target.id AS targetId,
    target.name AS targetName,
    target.category AS targetCategory,

    start.id AS startId,
    start.name AS startName,

    [node IN nodes(path) |
      {
        id: node.id,
        name: node.name,
        category: node.category
      }
    ] AS pathNodes,

    length(path) AS hops

  ORDER BY hops ASC
`;
