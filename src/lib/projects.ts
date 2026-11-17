import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { Query, type Models } from "node-appwrite";

import { appwriteConfig, isAppwriteConfigured } from "@/lib/appwrite/config";
import { createAdminClient } from "@/lib/appwrite/server";
import placeholderData from "@/data/projects.json";

export type Project = {
  id: string;
  title: string;
  summary: string;
  tech: string[];
  repoUrl?: string;
  liveUrl?: string;
  year: number;
  featured: boolean;
};

type ProjectRow = Models.Row & {
  title: string;
  summary: string;
  tech: string[];
  repoUrl?: string | null;
  liveUrl?: string | null;
  year: number;
  featured: boolean;
  order: number;
};

/**
 * Placeholder projects, shown until Appwrite is connected (or if it is
 * unreachable). `npm run appwrite:setup` seeds these same rows into the
 * `projects` table so you can edit them from the Appwrite console.
 */
export const placeholderProjects: Project[] = placeholderData;

function toProject(row: ProjectRow): Project {
  return {
    id: row.$id,
    title: row.title,
    summary: row.summary,
    tech: row.tech ?? [],
    repoUrl: row.repoUrl ?? undefined,
    liveUrl: row.liveUrl ?? undefined,
    year: row.year,
    featured: row.featured,
  };
}

export type ProjectsResult = {
  projects: Project[];
  source: "appwrite" | "placeholder";
};

/**
 * Loads projects from Appwrite, cached for an hour. Falls back to the
 * placeholder list when Appwrite is not configured or the request fails.
 */
export async function getProjects(): Promise<ProjectsResult> {
  "use cache";
  cacheLife("hours");
  cacheTag("projects");

  if (!isAppwriteConfigured()) {
    return { projects: placeholderProjects, source: "placeholder" };
  }

  try {
    const { tablesDB } = createAdminClient();
    const res = await tablesDB.listRows<ProjectRow>({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.tables.projects,
      queries: [Query.orderAsc("order"), Query.limit(100)],
    });
    return { projects: res.rows.map(toProject), source: "appwrite" };
  } catch (error) {
    console.error("[projects] Failed to load from Appwrite:", error);
    return { projects: placeholderProjects, source: "placeholder" };
  }
}
