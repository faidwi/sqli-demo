import { createDemoDb, vulnerableLogin, secureLogin } from "../../lib/db";
import { getCredentials } from "../../lib/settings";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  const { mode, username = "", password = "" } = req.body || {};
  const { username: seedUsername, npm: seedNpm } = getCredentials(req);

  const db = await createDemoDb(seedUsername, seedNpm);

  let result;
  if (mode === "aman") {
    result = secureLogin(db, username, password);
  } else {
    result = vulnerableLogin(db, username, password);
  }

  db.close();

  const success = result.rows && result.rows.length > 0;

  res.status(200).json({
    mode: mode === "aman" ? "aman" : "rentan",
    sql: result.sql,
    params: result.params || null,
    success,
    user: success ? result.rows[0].username : null,
    error: result.error,
  });
}
