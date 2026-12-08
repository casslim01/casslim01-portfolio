/**
 * One-time (and safe to re-run) Appwrite bootstrap for the portfolio.
 *
 *   npm run appwrite:setup
 *
 * Creates the database and the `projects` table with its columns, then
 * seeds it with the placeholder rows from
 * src/data/projects.json if the table is empty. Anything that already
 * exists is left untouched.
 *
 * Reads credentials from .env.local (see .env.example).
 */
import { Client, Query, TablesDB } from "node-appwrite";

import seedProjects from "../src/data/projects.json" with { type: "json" };

const {
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  APPWRITE_API_KEY,
  APPWRITE_DATABASE_ID = "portfolio",
} = process.env;

const missing = Object.entries({ APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY })
  .filter(([, v]) => !v)
  .map(([k]) => k);
if (missing.length) {
  console.error(`✗ Missing env vars in .env.local: ${missing.join(", ")}`);
  process.exit(1);
}

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID)
  .setKey(APPWRITE_API_KEY);
const db = new TablesDB(client);
const databaseId = APPWRITE_DATABASE_ID || "portfolio";

const TABLES = [
  {
    tableId: "projects",
    name: "Projects",
    columns: [
      { key: "title", type: "varchar", size: 128, required: true },
      { key: "summary", type: "varchar", size: 1000, required: true },
      { key: "tech", type: "varchar", size: 64, required: false, array: true },
      { key: "repoUrl", type: "url", required: false },
      { key: "liveUrl", type: "url", required: false },
      { key: "year", type: "integer", required: true },
      { key: "featured", type: "boolean", required: false, default: false },
      { key: "order", type: "integer", required: false, default: 0 },
    ],
  },
];

const isNotFound = (e) => e?.code === 404;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Returns true if `get()` finds the resource, false on 404.
 * We check before creating because plan-limit errors (e.g. the Free plan's
 * one-database cap) are returned instead of 409 for resources that exist.
 */
async function exists(get) {
  try {
    await get();
    return true;
  } catch (e) {
    if (isNotFound(e)) return false;
    throw e;
  }
}

async function ensureDatabase() {
  if (await exists(() => db.get({ databaseId }))) {
    console.log(`• Database "${databaseId}" already exists`);
    return;
  }
  await db.create({ databaseId, name: "Portfolio" });
  console.log(`✓ Created database "${databaseId}"`);
}

async function ensureTable({ tableId, name, columns }) {
  if (await exists(() => db.getTable({ databaseId, tableId }))) {
    console.log(`• Table "${tableId}" already exists`);
    return;
  }
  // No permissions: only the server (API key) can read or write.
  await db.createTable({ databaseId, tableId, name, permissions: [], rowSecurity: false, columns });
  console.log(`✓ Created table "${tableId}" with ${columns.length} columns`);
}

/** Columns are created asynchronously; wait until they're usable. */
async function waitForColumns(tableId, timeoutMs = 60_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    const { columns } = await db.listColumns({ databaseId, tableId });
    const pending = columns.filter((c) => c.status !== "available");
    const failed = columns.filter((c) => c.status === "failed");
    if (failed.length) throw new Error(`Columns failed on "${tableId}": ${failed.map((c) => c.key).join(", ")}`);
    if (!pending.length) return;
    await sleep(1000);
  }
  throw new Error(`Timed out waiting for columns on "${tableId}"`);
}

async function seedProjectsTable() {
  const { total } = await db.listRows({ databaseId, tableId: "projects", queries: [Query.limit(1)] });
  if (total > 0) {
    console.log(`• Table "projects" already has ${total} row(s); skipping seed`);
    return;
  }
  for (const [order, p] of seedProjects.entries()) {
    const { id, ...data } = p;
    await db.createRow({
      databaseId,
      tableId: "projects",
      rowId: id,
      data: { repoUrl: null, liveUrl: null, ...data, order },
    });
  }
  console.log(`✓ Seeded ${seedProjects.length} placeholder projects`);
}

try {
  console.log(`→ Connecting to ${APPWRITE_ENDPOINT} (project ${APPWRITE_PROJECT_ID})`);
  await ensureDatabase();
  for (const table of TABLES) {
    await ensureTable(table);
    await waitForColumns(table.tableId);
  }
  await seedProjectsTable();
  console.log("\n✓ Appwrite is ready.");
} catch (e) {
  console.error(`\n✗ Setup failed: ${e?.message ?? e}`);
  if (e?.code === 401) console.error("  Check APPWRITE_API_KEY and that it has the database scopes listed in the README.");
  process.exit(1);
}
