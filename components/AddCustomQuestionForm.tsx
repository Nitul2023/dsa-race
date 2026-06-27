import { addCustomQuestion } from "@/lib/actions";

export function AddCustomQuestionForm({ topics }: { topics: { id: string; name: string }[] }) {
  return (
    <form action={addCustomQuestion} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-lg font-black text-slate-950">Add custom question</h2>
      <p className="mt-1 text-sm text-slate-500">Add extra GFG, POTD, or placement questions to your race.</p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <input
          name="title"
          required
          placeholder="Question title"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-950"
        />
        <input
          name="url"
          placeholder="Question URL"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-950"
        />
        <select name="topicId" required className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-950">
          <option value="">Select topic</option>
          {topics.map((topic) => (
            <option key={topic.id} value={topic.id}>
              {topic.name}
            </option>
          ))}
        </select>
        <select name="difficulty" className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-950">
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
        </select>
        <input
          name="pattern"
          placeholder="Pattern, e.g. Two Pointers"
          className="rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-950 md:col-span-2"
        />
      </div>

      <button className="mt-4 rounded-full bg-slate-950 px-5 py-3 text-sm font-bold text-white transition hover:bg-slate-800">
        Add question
      </button>
    </form>
  );
}
