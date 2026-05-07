import type { SignSvgProps } from "./types";

export function ParkingSign({ className, title = "Parkovka" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <rect x="12" y="12" width="96" height="96" rx="8" fill="#2563eb" />
      <text x="60" y="82" textAnchor="middle" fontSize="68" fontWeight="800" fill="#ffffff">P</text>
    </svg>
  );
}
