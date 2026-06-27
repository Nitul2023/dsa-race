import Link from "next/link";
import { StatsCard } from "@/components/StatsCard";
import { TopicProgress } from "@/components/TopicProgress";
import { DifficultyChart } from "@/components/DifficultyChart";
import { WeakTopics } from "@/components/WeakTopics";
import { RecentActivity } from "@/components/RecentActivity";
import { getCurrentUser } from "@/lib/current-user";
import { getDashboardStats } from "@/lib/stats";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const stats = await getDashboardStats(user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[2rem] bg-slate-950 p-6 text-white md:flex-row md:items-end">
        <div>
          <p className="text-sm font-bold text-blue-200">Welcome back, {user.name || "Racer"}</p>
          <h1 className="mt-2 text-3xl font-black tracking-tight md:text-5xl">Your DSA dashboard</h1>
          <p className="mt-3 text-slate-300">Track your progress and attack your weakest topics first.</p>
        </div>
        <Link href="/topics" className="rounded-full bg-white px-5 py-3 text-center text-sm font-black text-slate-950">
          Mark solved
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard label="Total solved" value={stats.solvedCount} helper={`${stats.completionPercent}% complete`} />
        <StatsCard label="Total questions" value={stats.totalQuestions} helper="Seeded + custom" />
        <StatsCard label="Current streak" value={`${stats.currentStreak}d`} helper="Days with at least 1 solve" />
        <StatsCard label="This week" value={stats.solvedThisWeek} helper={`${stats.topicsCleared} topics cleared`} />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <TopicProgress items={stats.topicProgress} />
        <div className="space-y-6">
          <DifficultyChart data={stats.difficultyBreakdown} />
          <WeakTopics items={stats.weakTopics} />
        </div>
      </div>

      <RecentActivity items={stats.recentActivity} />
    </div>
  );
}
