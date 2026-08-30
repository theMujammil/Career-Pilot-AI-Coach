"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { generateAIInsights } from "./dashboard";

export async function updateUser(data) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  if (!user) throw new Error("User not found");

  try {
    // Fix: skills comes from the form as a comma-separated string, parse it here
    const skillsArray =
      typeof data.skills === "string"
        ? data.skills
            .split(",")
            .map((s) => s.trim())
            .filter(Boolean)
        : data.skills || [];

    // Step 1: Handle IndustryInsight first because User.industry is a foreign key
    // that references IndustryInsight.industry. It must exist before we update the user.
    let targetIndustry = data.industry;
    let existingInsight = await db.industryInsight.findUnique({
      where: { industry: targetIndustry },
    });

    if (!existingInsight) {
      try {
        const aiInsights = await generateAIInsights(targetIndustry);

        await db.industryInsight.upsert({
          where: { industry: targetIndustry },
          update: {}, // Don't overwrite if someone else created it exactly now
          create: {
            industry: targetIndustry,
            ...aiInsights,
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        });
      } catch (geminiError) {
        console.warn(
          "Gemini insight generation failed (non-fatal):",
          geminiError.message
        );

        // Create a placeholder insight so the dashboard doesn't break, and FK constraints pass
        await db.industryInsight.upsert({
          where: { industry: targetIndustry },
          update: {},
          create: {
            industry: targetIndustry,
            salaryRanges: [
              { role: "Entry Level", min: 40000, max: 70000, median: 55000, location: "US" },
              { role: "Mid Level", min: 70000, max: 110000, median: 90000, location: "US" },
              { role: "Senior Level", min: 110000, max: 160000, median: 135000, location: "US" },
            ],
            growthRate: 10,
            demandLevel: "High",
            topSkills: skillsArray.length > 0 ? skillsArray.slice(0, 5) : ["Communication", "Problem Solving", "Teamwork"],
            marketOutlook: "Positive",
            keyTrends: ["AI Integration", "Remote Work", "Automation", "Cloud Computing", "Data-Driven Decisions"],
            recommendedSkills: ["Python", "Data Analysis", "Project Management", "Communication", "Cloud Platforms"],
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        });
      }
    }

    // Step 2: Now that IndustryInsight exists, we can safely update the user
    // without triggering a Prisma Foreign Key (P2003) violation.
    const updatedUser = await db.user.update({
      where: { id: user.id },
      data: {
        industry: data.industry,
        experience: parseInt(data.experience, 10),
        bio: data.bio,
        skills: skillsArray,
      },
    });

    revalidatePath("/");
    return { success: true, user: updatedUser };
  } catch (error) {
    console.error("Error updating user and industry:", error.message);
    throw new Error("Failed to update profile");
  }
}

export async function getUserOnboardingStatus() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  try {
    const user = await db.user.findUnique({
      where: { clerkUserId: userId },
      select: { industry: true },
    });

    return {
      isOnboarded: !!user?.industry,
    };
  } catch (error) {
    console.error("Error checking onboarding status:", error);
    throw new Error("Failed to check onboarding status");
  }
}

import { clerkClient } from "@clerk/nextjs/server";

export async function getUserAccountDetails() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const client = await clerkClient();
  const clerkUser = await client.users.getUser(userId);

  const prismaUser = await db.user.findUnique({
    where: { clerkUserId: userId },
  });

  // Sanitize Clerk user data to ensure it's serializable for the client
  const serializedClerkUser = {
    fullName: clerkUser.fullName,
    username: clerkUser.username,
    imageUrl: clerkUser.imageUrl,
    firstName: clerkUser.firstName,
    createdAt: clerkUser.createdAt,
    emailAddresses: clerkUser.emailAddresses.map(email => ({
      emailAddress: email.emailAddress
    })),
  };

  return {
    clerkUser: serializedClerkUser,
    prismaUser: JSON.parse(JSON.stringify(prismaUser)), // Ensure Prisma data is also clean
  };
}

export async function deleteUserAccount() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const client = await clerkClient();

  try {
    // 1. Delete from Prisma (Cascade delete will handle associated items)
    await db.user.delete({
      where: { clerkUserId: userId },
    });

    // 2. Delete from Clerk
    await client.users.deleteUser(userId);

    return { success: true };
  } catch (error) {
    console.error("Error deleting user account:", error.message);
    throw new Error("Failed to delete account. Please try again later.");
  }
}
