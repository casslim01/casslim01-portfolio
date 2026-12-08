/**
 * Keep-alive ping for the Appwrite project.
 *
 *   npm run appwrite:ping
 *
 * Makes a real (but tiny) database read so the project registers activity.
 * Run weekly by .github/workflows/appwrite-keepalive.yml. Exits non-zero on
 * failure so GitHub emails you if the ping stops working.
 */
import { Client, Query, TablesDB } from "node-appwrite";

const {
  APPWRITE_ENDPOINT,
  APPWRITE_PROJECT_ID,
  APPWRITE_API_KEY,
  APPWRITE_DATABASE_ID,
} = process.env;
const databaseId = APPWRITE_DATABASE_ID || "portfolio";

const missing = Object.entries({ APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID, APPWRITE_API_KEY })
  .filter(([, v]) => !v)
  .map(([k]) => k);
if (missing.length) {
  console.error(`✗ Missing env vars: ${missing.join(", ")}`);
  process.exit(1);
}

const client = new Client()
  .setEndpoint(APPWRITE_ENDPOINT)
  .setProject(APPWRITE_PROJECT_ID)
  .setKey(APPWRITE_API_KEY);
const db = new TablesDB(client);

const started = Date.now();
try {
  const { total } = await db.listRows({
    databaseId,
    tableId: "projects",
    queries: [Query.limit(1)],
  });
  console.log(`✓ Appwrite responded in ${Date.now() - started}ms (projects: ${total} rows)`);
} catch (e) {
  console.error(`✗ Ping failed: ${e?.code ?? ""} ${e?.message ?? e}`);
  process.exit(1);
}
