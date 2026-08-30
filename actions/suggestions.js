"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function submitSuggestion(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const { title, description, category } = data;

  if (!title?.trim()) throw new Error("Title is required");
  if (!description?.trim()) throw new Error("Description is required");

  try {
    const suggestion = await db.suggestion.create({
      data: {
        clerkUserId: userId,
        title: title.trim(),
        description: description.trim(),
        category: category || "general",
        status: "pending",
      },
    });

    revalidatePath("/suggest-feature");
    return { success: true, id: suggestion.id };
  } catch (error) {
    console.error("Error submitting suggestion:", error);
    throw new Error("Failed to submit suggestion. Please try again.");
  }
}
