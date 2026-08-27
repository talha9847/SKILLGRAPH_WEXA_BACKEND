export const GET_DEVELOPER_SKILLS = `
  MATCH (d:Developer {id: $developerId})
        -[r:HAS_SKILL]->
        (s:Skill)
  RETURN DISTINCT
    s.id AS id,
    s.name AS name,
    s.category AS category,
    r.level AS level
  ORDER BY s.name
`;

export const GET_DEVELOPER_PROJECTS = `
  MATCH (d:Developer {id: $developerId})
        -[:BUILT]->
        (p:Project)
  RETURN DISTINCT
    p.id AS id,
    p.name AS name,
    p.description AS description
  ORDER BY p.name
`;

export const GET_DEVELOPER_PROFILE = `
  MATCH (d:Developer {id: $developerId})

  OPTIONAL MATCH (d)-[:HAS_SKILL]->(s:Skill)

  OPTIONAL MATCH (d)-[:BUILT]->(p:Project)

  RETURN
    d.id AS developerId,
    d.name AS developerName,

    collect(DISTINCT {
      id: s.id,
      name: s.name,
      category: s.category
    }) AS skills,

    collect(DISTINCT {
      id: p.id,
      name: p.name,
      description: p.description
    }) AS projects
`;
