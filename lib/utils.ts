import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function initials(name?: string | null) {
  if (!name) return "DR";
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function formatDate(date?: Date | null) {
  if (!date) return "Not active yet";
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(date);
}

export function difficultyClass(difficulty: string) {
  if (difficulty === "Easy") return "bg-emerald-100 text-emerald-700";
  if (difficulty === "Medium") return "bg-amber-100 text-amber-700";
  return "bg-rose-100 text-rose-700";
}
