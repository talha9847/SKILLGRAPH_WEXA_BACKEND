export const GET_JOB_ROLES = `
  MATCH (r:JobRole)
  RETURN
    r.id AS id,
    r.name AS name
  ORDER BY r.name
`;