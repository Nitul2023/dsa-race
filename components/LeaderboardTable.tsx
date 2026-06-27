import Image from "next/image";
import Link from "next/link";
import { formatDate, initials } from "@/lib/utils";

export type LeaderboardRow = {
  id: string;
  name: string;
  image: string | null;
  solved: number;
  topicsCleared: number;
  weeklySolved: number;
  lastActive: Date | null;
};

export function LeaderboardTable({ rows }: { rows: LeaderboardRow[] }) {
  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[780px] text-left text-sm">
          <thead className="bg-slate-50 text-slate-500">
            <tr>
              <th className="px-5 py-4">Rank</th>
              <th className="px-5 py-4">Racer</th>
              <th className="px-5 py-4">Solved</th>
              <th className="px-5 py-4">This week</th>
              <th className="px-5 py-4">Topics cleared</th>
              <th className="px-5 py-4">Last active</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                  No racers yet. Sign in with GitHub to join the race.
                </td>
              </tr>
            ) : (
              rows.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-4 font-black text-slate-950">#{index + 1}</td>
                  <td className="px-5 py-4">
                    <Link href={`/profile/${row.id}`} className="flex items-center gap-3 font-bold text-slate-900 hover:underline">
                      {row.image ? (
                        <Image src={row.image} alt={row.name} width={36} height={36} className="rounded-full" />
                      ) : (
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-xs text-white">
                          {initials(row.name)}
                        </span>
                      )}
                      {row.name}
                    </Link>
                  </td>
                  <td className="px-5 py-4 font-bold text-slate-900">{row.solved}</td>
                  <td className="px-5 py-4 text-slate-700">{row.weeklySolved}</td>
                  <td className="px-5 py-4 text-slate-700">{row.topicsCleared}</td>
                  <td className="px-5 py-4 text-slate-500">{formatDate(row.lastActive)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
