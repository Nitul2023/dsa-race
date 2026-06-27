import { prisma } from "@/lib/prisma";

export type TopicProgressItem = {
  topicId: string;
  topic: string;
  solved: number;
  total: number;
  percent: number;
};

export async function getDashboardStats(userId: string) {
  const [totalQuestions, allTopics, solvedProgress] = await Promise.all([
    prisma.question.count(),
    prisma.topic.findMany({
      orderBy: { order: "asc" },
      include: {
        _count: {
          select: { questions: true },
        },
      },
    }),
    prisma.progress.findMany({
      where: { userId, solved: true },
      include: {
        question: {
          include: { topic: true },
        },
      },
      orderBy: { solvedAt: "desc" },
    }),
  ]);

  const solvedCount = solvedProgress.length;

  const topicSolved = new Map<string, number>();
  const difficultySolved = new Map<string, number>();
  const solvedDateSet = new Set<string>();

  for (const item of solvedProgress) {
    const topicId = item.question.topicId;
    topicSolved.set(topicId, (topicSolved.get(topicId) || 0) + 1);
    difficultySolved.set(item.question.difficulty, (difficultySolved.get(item.question.difficulty) || 0) + 1);
    if (item.solvedAt) {
      solvedDateSet.add(item.solvedAt.toISOString().slice(0, 10));
    }
  }

  const topicProgress: TopicProgressItem[] = allTopics.map((topic) => {
    const solved = topicSolved.get(topic.id) || 0;
    const total = topic._count.questions;
    const percent = total === 0 ? 0 : Math.round((solved / total) * 100);

    return {
      topicId: topic.id,
      topic: topic.name,
      solved,
      total,
      percent,
    };
  });

  const weekStart = new Date();
  weekStart.setDate(weekStart.getDate() - 7);
  const solvedThisWeek = solvedProgress.filter((item) => item.solvedAt && item.solvedAt >= weekStart).length;

  const currentStreak = calculateStreak(solvedDateSet);
  const topicsCleared = topicProgress.filter((topic) => topic.total > 0 && topic.solved === topic.total).length;
  const weakTopics = topicProgress
    .filter((topic) => topic.total > 0)
    .sort((a, b) => a.percent - b.percent)
    .slice(0, 3);

  return {
    totalQuestions,
    solvedCount,
    completionPercent: totalQuestions === 0 ? 0 : Math.round((solvedCount / totalQuestions) * 100),
    solvedThisWeek,
    currentStreak,
    topicsCleared,
    topicProgress,
    weakTopics,
    difficultyBreakdown: ["Easy", "Medium", "Hard"].map((difficulty) => ({
      difficulty,
      solved: difficultySolved.get(difficulty) || 0,
    })),
    recentActivity: solvedProgress.slice(0, 10).map((item) => ({
      id: item.id,
      title: item.question.title,
      topic: item.question.topic.name,
      difficulty: item.question.difficulty,
      solvedAt: item.solvedAt,
      url: item.question.url,
    })),
  };
}

function calculateStreak(dateSet: Set<string>) {
  let streak = 0;
  const cursor = new Date();

  while (true) {
    const key = cursor.toISOString().slice(0, 10);
    if (!dateSet.has(key)) break;
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export async function getLeaderboard() {
  const users = await prisma.user.findMany({
    include: {
      progress: {
        where: { solved: true },
        include: {
          question: {
            include: { topic: true },
          },
        },
      },
    },
  });

  const topics = await prisma.topic.findMany({
    include: { questions: true },
  });

  return users
    .map((user) => {
      const solved = user.progress.length;
      const solvedDates = user.progress
        .map((p) => p.solvedAt)
        .filter((date): date is Date => Boolean(date));

      const lastActive = solvedDates.sort((a, b) => b.getTime() - a.getTime())[0] || null;

      const solvedQuestionIds = new Set(user.progress.map((p) => p.questionId));
      const topicsCleared = topics.filter(
        (topic) => topic.questions.length > 0 && topic.questions.every((q) => solvedQuestionIds.has(q.id))
      ).length;

      const weekStart = new Date();
      weekStart.setDate(weekStart.getDate() - 7);
      const weeklySolved = user.progress.filter((p) => p.solvedAt && p.solvedAt >= weekStart).length;

      return {
        id: user.id,
        name: user.name || "DSA Racer",
        image: user.image,
        email: user.email,
        solved,
        topicsCleared,
        weeklySolved,
        lastActive,
        joinedAt: user.createdAt,
      };
    })
    .sort((a, b) => b.solved - a.solved || b.weeklySolved - a.weeklySolved);
}
