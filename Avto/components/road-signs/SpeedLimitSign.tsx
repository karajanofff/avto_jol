import type { SignSvgProps } from "./types";

export function SpeedLimitSign({ className, value = 50, title = "Tezlik shegarası" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={`${title} ${value}`}>
      <circle cx="60" cy="60" r="48" fill="#ffffff" stroke="#dc2626" strokeWidth="12" />
      <text x="60" y="72" textAnchor="middle" fontSize="34" fontWeight="800" fill="#111827">{value}</text>
    </svg>
  );
}
