import { RoadSign } from "@/components/road-signs";

export function RoadSignGraphic({ category, label }: { category: string; label: string }) {
  const type = category.includes("Tıyım")
    ? "no-entry"
    : category.includes("Buyırıw")
      ? "turn-right"
      : category.includes("Ustunlıq")
        ? "yield"
        : category.includes("Axborot")
          ? "pedestrian-crossing"
          : "children";

  return (
    <div className="grid w-full place-items-center rounded-md bg-slate-50 p-3">
      <RoadSign type={type} title={label} className="h-28 w-28" />
    </div>
  );
}
