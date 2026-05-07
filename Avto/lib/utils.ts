import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function percent(score: number, total: number) {
  return total === 0 ? 0 : Math.round((score / total) * 100);
}

export function recommendation(value: number) {
  if (value < 50) return "Temalardı qayta tákirarlaw usınıs etiledi.";
  if (value < 80) return "Bilim dárejesi jaqsı, ayırım temalardı bekkemlew kerek.";
  return "Ájayıp nátiyje, negizgi qaǵıydalar jaqsı ózlestirilgen.";
}
