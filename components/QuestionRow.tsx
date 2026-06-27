import Link from "next/link";
import { toggleQuestionSolved } from "@/lib/actions";
import { difficultyClass } from "@/lib/utils";

type QuestionRowProps = {
  id: string;
  title: string;
  source: string;
  url: string | null;
  difficulty: string;
  pattern: string | null;
  solved: boolean;
};

export function QuestionRow({ id, title, source, url, difficulty, pattern, solved }: QuestionRowProps) {
  return (
    <div className="grid gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm md:grid-cols-[1fr_auto] md:items-center">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          {url ? (
            <Link href={url} target="_blank" className="font-bold text-slate-900 hover:underline">
              {title}
            </Link>
          ) : (
            <p className="font-bold text-slate-900">{title}</p>
          )}
          <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-bold text-blue-700">{source}</span>
          <span className={`rounded-full px-2 py-1 text-xs font-bold ${difficultyClass(difficulty)}`}>{difficulty}</span>
        </div>
        {pattern ? <p className="mt-1 text-sm text-slate-500">Pattern: {pattern}</p> : null}
      </div>

      <form action={toggleQuestionSolved}>
        <input type="hidden" name="questionId" value={id} />
        <input type="hidden" name="shouldSolve" value={String(!solved)} />
        <button
          className={
            solved
              ? "rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700 transition hover:bg-emerald-200"
              : "rounded-full bg-slate-950 px-4 py-2 text-sm font-bold text-white transition hover:bg-slate-800"
          }
        >
          {solved ? "Solved ✓" : "Mark solved"}
        </button>
      </form>
    </div>
  );
}
