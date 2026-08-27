export const GET_SKILL_GRAPH = `
  MATCH (s:Skill {id: $skillId})
  OPTIONAL MATCH path =
    (s)-[:RELATED_TO|PREREQUISITE_FOR|USED_WITH*1..2]-(connected)

  UNWIND CASE
    WHEN path IS NULL THEN []
    ELSE nodes(path)
  END AS node

  UNWIND CASE
    WHEN path IS NULL THEN []
    ELSE relationships(path)
  END AS relationship

  RETURN
    collect(DISTINCT {
      id: node.id,
      label: node.name,
      type: labels(node)[0]
    }) AS nodes,

    collect(DISTINCT {
      source: startNode(relationship).id,
      target: endNode(relationship).id,
      type: type(relationship)
    }) AS relationships
`;

export const GET_SKILL_BY_ID = `
  MATCH (s:Skill {id: $skillId})
  RETURN s
`;
