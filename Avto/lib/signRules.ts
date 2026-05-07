import { signCategories } from "@/data/roadSigns";

export const roadSignCategories = [...signCategories];

export function signValue(type: string, code?: string) {
  if (type === "speed-limit" && code?.includes("70")) return 70;
  return 50;
}

export function categoryTone(category: string) {
  if (category.includes("Eskertiwshi")) return "border-yellow-300 bg-yellow-50 text-yellow-900";
  if (category.includes("Tıyım")) return "border-red-300 bg-red-50 text-red-900";
  if (category.includes("Buyırıw")) return "border-blue-300 bg-blue-50 text-blue-900";
  if (category.includes("Servis")) return "border-sky-300 bg-sky-50 text-sky-900";
  if (category.includes("Ustunlıq")) return "border-amber-300 bg-amber-50 text-amber-900";
  return "border-blue-300 bg-blue-50 text-blue-900";
}
