"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getCurrentUser } from "@/lib/current-user";

export async function toggleQuestionSolved(formData: FormData) {
  const user = await getCurrentUser();
  const questionId = String(formData.get("questionId") || "");
  const shouldSolve = String(formData.get("shouldSolve")) === "true";

  if (!questionId) return;

  await prisma.progress.upsert({
    where: {
      userId_questionId: {
        userId: user.id,
        questionId,
      },
    },
    update: {
      solved: shouldSolve,
      solvedAt: shouldSolve ? new Date() : null,
      attempts: shouldSolve ? { increment: 1 } : undefined,
    },
    create: {
      userId: user.id,
      questionId,
      solved: shouldSolve,
      solvedAt: shouldSolve ? new Date() : null,
      attempts: shouldSolve ? 1 : 0,
    },
  });


  revalidatePath("/topics");
  revalidatePath("/dashboard");
  revalidatePath("/leaderboard");
  revalidatePath("/race");
}

export async function addCustomQuestion(formData: FormData) {
  await getCurrentUser();

  const title = String(formData.get("title") || "").trim();
  const topicId = String(formData.get("topicId") || "");
  const difficulty = String(formData.get("difficulty") || "Easy");
  const url = String(formData.get("url") || "").trim();
  const pattern = String(formData.get("pattern") || "").trim();

  if (!title || !topicId) return;

  await prisma.question.create({
    data: {
      title,
      topicId,
      source: "Custom",
      difficulty,
      url: url || null,
      pattern: pattern || null,
    },
  });

  revalidatePath("/topics");
  redirect("/topics");
}
