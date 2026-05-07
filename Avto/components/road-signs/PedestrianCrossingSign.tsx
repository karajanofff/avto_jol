import type { SignSvgProps } from "./types";

export function PedestrianCrossingSign({ className, title = "Jayawlar ótiw ornı" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <rect x="12" y="12" width="96" height="96" rx="8" fill="#2563eb" />
      <polygon points="60,22 94,88 26,88" fill="#ffffff" />
      <circle cx="60" cy="43" r="7" fill="#111827" />
      <path d="M58 51 L51 68 M58 51 L70 62 M51 68 L40 82 M51 68 L66 82 M56 58 L45 61" stroke="#111827" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M32 92 H88" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
    </svg>
  );
}
