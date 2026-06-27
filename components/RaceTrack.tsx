"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { initials } from "@/lib/utils";
type RaceRacer = {
  id: string;
  name: string;
  image: string | null;
  solved: number;
};

type RaceTrackProps = {
  racers: RaceRacer[];
  totalQuestions: number;
};

export function RaceTrack({ racers, totalQuestions }: RaceTrackProps) {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-black text-slate-950">Race track</h2>
          <p className="text-sm text-slate-500">Avatar position is based on total solved percentage.</p>
        </div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">Finish: {totalQuestions} questions</span>
      </div>

      <div className="mt-8 space-y-7">
        {racers.length === 0 ? (
          <p className="rounded-2xl bg-slate-50 p-5 text-sm text-slate-500">No racers yet. Sign in and solve your first problem.</p>
        ) : (
          racers.map((racer, index) => {
            const percent = totalQuestions === 0 ? 0 : Math.min(100, Math.round((racer.solved / totalQuestions) * 100));
            return (
              <div key={racer.id} className="grid gap-3 md:grid-cols-[160px_1fr_70px] md:items-center">
                <div className="flex items-center gap-2 font-bold text-slate-800">
                  <span className="text-slate-400">#{index + 1}</span>
                  <span className="truncate">{racer.name}</span>
                </div>
                <div className="relative h-14 rounded-full bg-gradient-to-r from-blue-100 via-slate-100 to-emerald-100 p-1">
                  <div className="absolute left-2 top-1/2 h-2 w-[calc(100%-1rem)] -translate-y-1/2 rounded-full bg-white" />
                  <div className="absolute left-[8%] top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-blue-300" />
                  <div className="absolute left-[45%] top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-amber-300" />
                  <div className="absolute left-[75%] top-1/2 h-6 w-1 -translate-y-1/2 rounded-full bg-purple-300" />
                  <motion.div
                    className="absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-slate-950 text-xs font-black text-white shadow-lg"
                    animate={{ left: `calc(${percent}% - 24px)` }}
                    transition={{ type: "spring", stiffness: 90, damping: 16 }}
                  >
                    {racer.image ? (
                      <Image src={racer.image} alt={racer.name} width={42} height={42} className="rounded-full" />
                    ) : (
                      initials(racer.name)
                    )}
                  </motion.div>
                </div>
                <p className="text-right text-sm font-black text-slate-700">{percent}%</p>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
