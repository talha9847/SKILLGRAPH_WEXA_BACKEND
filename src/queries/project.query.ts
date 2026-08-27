export const GET_DEVELOPER_PROJECTS = `
MATCH (d:Developer {id: $developerId})
      -[:BUILT]->(p:Project)

  RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description

  ORDER BY p.name
`;

export const GET_PROJECT_DETAILS = `
  MATCH (p:Project {id: $projectId})

  OPTIONAL MATCH (p)-[:USES_SKILL]->(s:Skill)
  OPTIONAL MATCH (p)-[:USES_TECH]->(t:Technology)

  RETURN
    p.id AS id,
    p.name AS name,
    p.description AS description,
    collect(DISTINCT {
      id: s.id,
      name: s.name,
      category: s.category
    }) AS skills,
    collect(DISTINCT {
      id: t.id,
      name: t.name
    }) AS technologies
`;
