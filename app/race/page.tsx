import { RaceTrack } from "@/components/RaceTrack";
import { LeaderboardTable } from "@/components/LeaderboardTable";
import { getLeaderboard } from "@/lib/stats";
import { prisma } from "@/lib/prisma";

export default async function RacePage() {
  const [leaderboard, totalQuestions] = await Promise.all([
    getLeaderboard(),
    prisma.question.count(),
  ]);

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-slate-950 p-6 text-white shadow-sm">
        <h1 className="text-3xl font-black tracking-tight md:text-5xl">Race track</h1>
        <p className="mt-3 max-w-2xl text-slate-300">
          A fun visual race where each friend moves forward based on total solved progress.
        </p>
      </div>
      <RaceTrack
        racers={leaderboard.map((racer) => ({
          id: racer.id,
          name: racer.name,
          image: racer.image,
          solved: racer.solved,
        }))}
        totalQuestions={totalQuestions}
      />
      <LeaderboardTable rows={leaderboard} />
    </div>
  );
}
