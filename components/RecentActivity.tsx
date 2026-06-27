import Link from "next/link";
import { formatDate, difficultyClass } from "@/lib/utils";

export function RecentActivity({
  items,
}: {
  items: { id: string; title: string; topic: string; difficulty: string; solvedAt: Date | null; url: string | null }[];
}) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-black text-slate-950">Recent activity</h2>
      <div className="mt-4 space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">No solves yet. Go to Topics and mark your first problem solved.</p>
        ) : (
          items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-slate-100 p-4">
              <div className="flex flex-wrap items-center gap-2">
                {item.url ? (
                  <Link href={item.url} target="_blank" className="font-bold text-slate-900 hover:underline">
                    {item.title}
                  </Link>
                ) : (
                  <p className="font-bold text-slate-900">{item.title}</p>
                )}
                <span className={`rounded-full px-2 py-1 text-xs font-bold ${difficultyClass(item.difficulty)}`}>
                  {item.difficulty}
                </span>
              </div>
              <p className="mt-1 text-sm text-slate-500">
                {item.topic} · {formatDate(item.solvedAt)}
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
