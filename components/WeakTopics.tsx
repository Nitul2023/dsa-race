import type { TopicProgressItem } from "@/lib/stats";

export function WeakTopics({ items }: { items: TopicProgressItem[] }) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-black text-slate-950">Weak-area callouts</h2>
      <p className="mt-1 text-sm text-slate-500">Focus here to move faster in the race.</p>
      <div className="mt-5 space-y-3">
        {items.length === 0 ? (
          <p className="text-sm text-slate-500">Seed questions first to get weak-topic insights.</p>
        ) : (
          items.map((item) => (
            <div key={item.topicId} className="rounded-2xl bg-slate-50 p-4">
              <p className="font-bold text-slate-800">{item.topic}</p>
              <p className="mt-1 text-sm text-slate-500">
                You solved {item.solved}/{item.total}. Pick one question from this topic today.
              </p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
