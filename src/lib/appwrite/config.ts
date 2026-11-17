/**
 * Appwrite configuration, read from environment variables.
 * See `.env.example` for what each variable is.
 *
 * Everything Appwrite-related runs on the server with an API key, so none
 * of these values are exposed to the browser (no NEXT_PUBLIC_ prefix).
 */
export const appwriteConfig = {
  endpoint: process.env.APPWRITE_ENDPOINT ?? "",
  projectId: process.env.APPWRITE_PROJECT_ID ?? "",
  apiKey: process.env.APPWRITE_API_KEY ?? "",
  databaseId: process.env.APPWRITE_DATABASE_ID || "portfolio",
  tables: {
    projects: "projects",
    messages: "messages",
  },
} as const;

/** True when the env vars needed to talk to Appwrite are present. */
export function isAppwriteConfigured() {
  const { endpoint, projectId, apiKey } = appwriteConfig;
  return Boolean(endpoint && projectId && apiKey);
}
