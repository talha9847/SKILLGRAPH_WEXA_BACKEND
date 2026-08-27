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
