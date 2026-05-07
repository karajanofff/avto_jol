import type { SignSvgProps } from "./types";

export function NoParkingSign({ className, title = "Toqtap turıw qadaǵan" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="48" fill="#2563eb" stroke="#dc2626" strokeWidth="10" />
      <path d="M28 92 L92 28" stroke="#dc2626" strokeWidth="10" strokeLinecap="round" />
      <text x="60" y="78" textAnchor="middle" fontSize="50" fontWeight="800" fill="#ffffff">P</text>
    </svg>
  );
}
