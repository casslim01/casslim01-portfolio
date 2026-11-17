import "server-only";

import { Client, TablesDB } from "node-appwrite";

import { appwriteConfig, isAppwriteConfigured } from "./config";

/**
 * Creates an admin Appwrite client authenticated with the server API key.
 * Never import this from a Client Component; `server-only` enforces that.
 */
export function createAdminClient() {
  if (!isAppwriteConfigured()) {
    throw new Error(
      "Appwrite is not configured. Set APPWRITE_ENDPOINT, APPWRITE_PROJECT_ID and APPWRITE_API_KEY in .env.local",
    );
  }

  const client = new Client()
    .setEndpoint(appwriteConfig.endpoint)
    .setProject(appwriteConfig.projectId)
    .setKey(appwriteConfig.apiKey);

  return {
    client,
    tablesDB: new TablesDB(client),
  };
}
