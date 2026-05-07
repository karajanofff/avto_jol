import type { SignSvgProps } from "./types";

export function RoundaboutSign({ className, title = "Aylanba háreket" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="50" fill="#2563eb" />
      <path d="M40 46 C52 28 80 34 84 55" stroke="#ffffff" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M84 55 L96 45 L96 67 Z" fill="#ffffff" />
      <path d="M78 78 C58 94 34 78 37 55" stroke="#ffffff" strokeWidth="9" fill="none" strokeLinecap="round" />
      <path d="M37 55 L25 65 L25 43 Z" fill="#ffffff" />
    </svg>
  );
}
