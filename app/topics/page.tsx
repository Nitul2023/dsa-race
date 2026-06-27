import { AddCustomQuestionForm } from "@/components/AddCustomQuestionForm";
import { QuestionRow } from "@/components/QuestionRow";
import { getCurrentUser } from "@/lib/current-user";
import { prisma } from "@/lib/prisma";

export default async function TopicsPage() {
  const user = await getCurrentUser();

  const [topics, progress] = await Promise.all([
    prisma.topic.findMany({
      orderBy: { order: "asc" },
      include: {
        questions: {
          orderBy: [{ difficulty: "asc" }, { title: "asc" }],
        },
      },
    }),
    prisma.progress.findMany({
      where: { userId: user.id, solved: true },
      select: { questionId: true },
    }),
  ]);

  const solvedSet = new Set(progress.map((item) => item.questionId));

  return (
    <div className="space-y-6">
      <div className="rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <h1 className="text-3xl font-black tracking-tight text-slate-950 md:text-5xl">Topics & questions</h1>
        <p className="mt-3 max-w-2xl text-slate-500">
          Browse the DSA sheet topic-wise. Mark questions solved and your dashboard, leaderboard, and race track will update.
        </p>
      </div>

      <AddCustomQuestionForm topics={topics.map((topic) => ({ id: topic.id, name: topic.name }))} />

      <div className="space-y-4">
        {topics.map((topic) => {
          const solved = topic.questions.filter((q) => solvedSet.has(q.id)).length;
          const percent = topic.questions.length === 0 ? 0 : Math.round((solved / topic.questions.length) * 100);

          return (
            <details key={topic.id} className="group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm" open={topic.order <= 3}>
              <summary className="flex cursor-pointer list-none flex-col justify-between gap-3 md:flex-row md:items-center">
                <div>
                  <h2 className="text-xl font-black text-slate-950">{topic.order}. {topic.name}</h2>
                  <p className="text-sm text-slate-500">{solved}/{topic.questions.length} solved · {percent}% complete</p>
                </div>
                <div className="h-3 w-full overflow-hidden rounded-full bg-slate-100 md:w-56">
                  <div className="h-full rounded-full bg-slate-950" style={{ width: `${percent}%` }} />
                </div>
              </summary>

              <div className="mt-5 space-y-3">
                {topic.questions.length === 0 ? (
                  <p className="rounded-2xl bg-slate-50 p-4 text-sm text-slate-500">No questions yet. Add a custom question above.</p>
                ) : (
                  topic.questions.map((question) => (
                    <QuestionRow
                      key={question.id}
                      id={question.id}
                      title={question.title}
                      source={question.source}
                      url={question.url}
                      difficulty={question.difficulty}
                      pattern={question.pattern}
                      solved={solvedSet.has(question.id)}
                    />
                  ))
                )}
              </div>
            </details>
          );
        })}
      </div>
    </div>
  );
}
