/**
 * One-time (and safe to re-run) Appwrite bootstrap for the portfolio.
 *
 *   npm run appwrite:setup
 *
 * Creates the database, the `projects` and `messages` tables with their
 * columns, then seeds `projects` with the placeholder rows from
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
  {
    tableId: "messages",
    name: "Contact messages",
    columns: [
      { key: "name", type: "varchar", size: 100, required: true },
      { key: "email", type: "email", required: true },
      { key: "message", type: "text", required: true },
      { key: "read", type: "boolean", required: false, default: false },
    ],
  },
];

const isConflict = (e) => e?.code === 409;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function ensureDatabase() {
  try {
    await db.create({ databaseId, name: "Portfolio" });
    console.log(`✓ Created database "${databaseId}"`);
  } catch (e) {
    if (!isConflict(e)) throw e;
    console.log(`• Database "${databaseId}" already exists`);
  }
}

async function ensureTable({ tableId, name, columns }) {
  try {
    // No permissions: only the server (API key) can read or write.
    await db.createTable({ databaseId, tableId, name, permissions: [], rowSecurity: false, columns });
    console.log(`✓ Created table "${tableId}" with ${columns.length} columns`);
  } catch (e) {
    if (!isConflict(e)) throw e;
    console.log(`• Table "${tableId}" already exists`);
  }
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
