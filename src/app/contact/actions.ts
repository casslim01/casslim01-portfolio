"use server";

import { ID } from "node-appwrite";
import { z } from "zod";

import { appwriteConfig, isAppwriteConfigured } from "@/lib/appwrite/config";
import { createAdminClient } from "@/lib/appwrite/server";

const messageSchema = z.object({
  name: z.string().trim().min(1, "NAME is required").max(100),
  email: z.email("EMAIL looks invalid").max(254),
  message: z
    .string()
    .trim()
    .min(10, "MESSAGE must be at least 10 characters")
    .max(5000, "MESSAGE is too long (max 5000)"),
});

export type ContactState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: Partial<Record<"name" | "email" | "message", string>>;
};

export async function sendMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real users never see or fill this field.
  if (formData.get("website")) {
    return { status: "success", message: "MESSAGE QUEUED. THANK YOU." };
  }

  const parsed = messageSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  });

  if (!parsed.success) {
    const fieldErrors: ContactState["fieldErrors"] = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as keyof NonNullable<ContactState["fieldErrors"]>;
      fieldErrors[key] ??= issue.message;
    }
    return {
      status: "error",
      message: "ERR: INVALID INPUT. CHECK FIELDS AND RETRY.",
      fieldErrors,
    };
  }

  if (!isAppwriteConfigured()) {
    return {
      status: "error",
      message: "ERR: BACKEND OFFLINE (APPWRITE NOT CONFIGURED).",
    };
  }

  try {
    const { tablesDB } = createAdminClient();
    await tablesDB.createRow({
      databaseId: appwriteConfig.databaseId,
      tableId: appwriteConfig.tables.messages,
      rowId: ID.unique(),
      data: { ...parsed.data, read: false },
    });
    return { status: "success", message: "MESSAGE TRANSMITTED. I'LL GET BACK TO YOU SOON." };
  } catch (error) {
    console.error("[contact] Failed to store message:", error);
    return {
      status: "error",
      message: "ERR: TRANSMISSION FAILED. PLEASE TRY AGAIN LATER.",
    };
  }
}
