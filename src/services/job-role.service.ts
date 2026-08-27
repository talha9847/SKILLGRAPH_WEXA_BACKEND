import { driver } from "../config/database.js";
import { GET_JOB_ROLES } from "../queries/job-role.queries.js";

export async function getJobRoles() {
  const session = driver.session();

  try {
    const result = await session.run(GET_JOB_ROLES);

    return result.records.map((record) => ({
      id: record.get("id"),
      name: record.get("name"),
    }));
  } finally {
    await session.close();
  }
}
