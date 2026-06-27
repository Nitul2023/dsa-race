import Image from "next/image";
import { notFound } from "next/navigation";
import { StatsCard } from "@/components/StatsCard";
import { TopicProgress } from "@/components/TopicProgress";
import { getDashboardStats } from "@/lib/stats";
import { prisma } from "@/lib/prisma";
import { formatDate, initials } from "@/lib/utils";

export default async function ProfilePage({ params }: { params: { id: string } }) {
  const user = await prisma.user.findUnique({ where: { id: params.id } });
  if (!user) notFound();

  const stats = await getDashboardStats(user.id);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-5 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200 md:flex-row md:items-center">
        {user.image ? (
          <Image src={user.image} alt={user.name || "Racer"} width={96} height={96} className="rounded-full" />
        ) : (
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-slate-950 text-2xl font-black text-white">
            {initials(user.name)}
          </div>
        )}
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">{user.name || "DSA Racer"}</h1>
          <p className="mt-2 text-slate-500">Joined {formatDate(user.createdAt)}</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <StatsCard label="Solved" value={stats.solvedCount} helper={`${stats.completionPercent}% complete`} />
        <StatsCard label="Current streak" value={`${stats.currentStreak}d`} />
        <StatsCard label="Topics cleared" value={stats.topicsCleared} />
      </div>

      <TopicProgress items={stats.topicProgress} />
    </div>
  );
}
