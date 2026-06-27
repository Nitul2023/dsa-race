import { LeaderboardTable } from "@/components/LeaderboardTable";
import { getLeaderboard } from "@/lib/stats";

export default async function LeaderboardPage() {
  const leaderboard = await getLeaderboard();

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Leaderboard</h1>
        <p className="mt-3 max-w-2xl text-slate-500">
          Sort your friend group by solved questions, weekly activity, and cleared topics.
        </p>
      </div>
      <LeaderboardTable rows={leaderboard} />
    </div>
  );
}
