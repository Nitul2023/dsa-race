import Link from "next/link";
import { Trophy, TimerReset, BarChart3 } from "lucide-react";
import { getLeaderboard } from "@/lib/stats";

export default async function LandingPage() {
  const leaderboard = await getLeaderboard();
  const topThree = leaderboard.slice(0, 3);

  return (
    <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
      <section className="rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft md:p-12">
        <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-blue-100">Solve. Track. Compete.</span>
        <h1 className="mt-8 max-w-3xl text-4xl font-black leading-tight tracking-tight md:text-6xl">
          Race your friends through DSA topics.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          Track solved problems, discover weak areas, and climb a friend-group leaderboard while preparing for placements.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/login" className="rounded-full bg-white px-6 py-3 text-sm font-black text-slate-950 transition hover:-translate-y-0.5">
            Start racing
          </Link>
          <Link href="/leaderboard" className="rounded-full border border-white/20 px-6 py-3 text-sm font-black text-white transition hover:bg-white/10">
            View leaderboard
          </Link>
        </div>
      </section>

      <section className="space-y-4">
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: Trophy, label: "Leaderboard" },
            { icon: TimerReset, label: "Streaks" },
            { icon: BarChart3, label: "Progress" },
          ].map((item) => (
            <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-4 text-center shadow-sm">
              <item.icon className="mx-auto h-6 w-6 text-slate-950" />
              <p className="mt-2 text-xs font-bold text-slate-600">{item.label}</p>
            </div>
          ))}
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-xl font-black text-slate-950">Top racers</h2>
          <div className="mt-4 space-y-3">
            {topThree.length === 0 ? (
              <p className="text-sm text-slate-500">No racers yet. Login to become #1.</p>
            ) : (
              topThree.map((user, index) => (
                <div key={user.id} className="flex items-center justify-between rounded-2xl bg-slate-50 p-4">
                  <div>
                    <p className="font-black text-slate-900">#{index + 1} {user.name}</p>
                    <p className="text-sm text-slate-500">{user.weeklySolved} solved this week</p>
                  </div>
                  <p className="text-2xl font-black text-slate-950">{user.solved}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
