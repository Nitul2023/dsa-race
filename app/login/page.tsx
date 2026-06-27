import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { authOptions } from "@/lib/auth";
import { SignInButton } from "@/components/SignInButton";

export default async function LoginPage() {
  const session = await getServerSession(authOptions);

  if (session) {
    redirect("/dashboard");
  }

  return (
    <div className="mx-auto grid max-w-3xl gap-6 rounded-[2rem] border border-slate-200 bg-white p-8 text-center shadow-sm md:p-12">
      <div>
        <p className="text-sm font-bold uppercase tracking-[0.3em] text-slate-400">GitHub login</p>
        <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950">Join the DSA Race</h1>
        <p className="mx-auto mt-4 max-w-xl text-slate-500">
          Sign in with GitHub to save your solved questions and appear on the leaderboard.
        </p>
      </div>
      <div className="mx-auto">
        <SignInButton />
      </div>
    </div>
  );
}
