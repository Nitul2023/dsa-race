import type { TopicProgressItem } from "@/lib/stats";

export function TopicProgress({ items }: { items: TopicProgressItem[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-950">Topic progress</h2>
          <p className="text-sm text-slate-500">Complete topics one checkpoint at a time.</p>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.topicId}>
            <div className="mb-1 flex items-center justify-between text-sm">
              <span className="font-semibold text-slate-700">{item.topic}</span>
              <span className="text-slate-500">
                {item.solved}/{item.total} · {item.percent}%
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-100">
              <div className="h-full rounded-full bg-slate-950 transition-all" style={{ width: `${item.percent}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
