import initSqlJs from "sql.js";
import fs from "fs";
import path from "path";

let SQL = null;

async function getSqlJs() {
  if (SQL) return SQL;
  const wasmPath = path.join(
    process.cwd(),
    "node_modules",
    "sql.js",
    "dist",
    "sql-wasm.wasm"
  );
  const wasmBinary = fs.readFileSync(wasmPath);
  SQL = await initSqlJs({ wasmBinary });
  return SQL;
}

/**
 * Creates a fresh in-memory SQLite database seeded with a single
 * demo_users row, taken from the cookie-configured username/npm
 * (or the defaults). This runs fresh on every request, which is fine
 * for a single-user demo: no external database account is needed,
 * and the SQL engine used (sql.js) is a real SQL engine, so the
 * injection behaviour demonstrated is genuine, not simulated.
 */
export async function createDemoDb(username, npm) {
  const SQLlib = await getSqlJs();
  const db = new SQLlib.Database();

  db.run(`
    CREATE TABLE demo_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,
      password TEXT NOT NULL
    );
  `);

  // Parameterized insert here is just internal seeding, unrelated to
  // the vulnerable/secure login paths below.
  const stmt = db.prepare(
    "INSERT INTO demo_users (username, password) VALUES (?, ?)"
  );
  stmt.run([username, npm]);
  stmt.free();

  return db;
}

/**
 * VULNERABLE: builds the query via raw string concatenation,
 * exactly like the classic textbook SQLi example. Returns both the
 * literal SQL string that was run and the result rows.
 */
export function vulnerableLogin(db, username, password) {
  const sql = `SELECT * FROM demo_users WHERE username='${username}' AND password='${password}'`;
  let rows = [];
  let error = null;
  try {
    const result = db.exec(sql);
    if (result.length > 0) {
      const { columns, values } = result[0];
      rows = values.map((row) =>
        Object.fromEntries(row.map((v, i) => [columns[i], v]))
      );
    }
  } catch (e) {
    error = e.message;
  }
  return { sql, rows, error };
}

/**
 * SECURE: uses a parameterized/prepared statement. User input is
 * always treated as data, never as part of the SQL text, so the same
 * payloads that break the vulnerable version have no special effect
 * here.
 */
export function secureLogin(db, username, password) {
  const sqlTemplate =
    "SELECT * FROM demo_users WHERE username = ? AND password = ?";
  let rows = [];
  let error = null;
  try {
    const stmt = db.prepare(sqlTemplate);
    stmt.bind([username, password]);
    while (stmt.step()) {
      rows.push(stmt.getAsObject());
    }
    stmt.free();
  } catch (e) {
    error = e.message;
  }
  return { sql: sqlTemplate, params: [username, password], rows, error };
}

/**
 * Safe, parameterized lookup used only to decide which popup message
 * to show ("username not found" vs "wrong password"). This is
 * separate from the vulnerable/secure query paths above and never
 * part of the SQL injection demonstration itself.
 */
export function usernameExists(db, username) {
  try {
    const stmt = db.prepare(
      "SELECT 1 FROM demo_users WHERE username = ? LIMIT 1"
    );
    stmt.bind([username]);
    const found = stmt.step();
    stmt.free();
    return found;
  } catch {
    return false;
  }
}
