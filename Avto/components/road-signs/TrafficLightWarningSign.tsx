import type { SignSvgProps } from "./types";

export function TrafficLightWarningSign({ className, title = "Svetofor retlew" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <polygon points="60,10 110,98 10,98" fill="#facc15" stroke="#dc2626" strokeWidth="8" strokeLinejoin="round" />
      <rect x="46" y="34" width="28" height="55" rx="8" fill="#111827" />
      <circle cx="60" cy="46" r="6" fill="#ef4444" />
      <circle cx="60" cy="62" r="6" fill="#facc15" />
      <circle cx="60" cy="78" r="6" fill="#22c55e" />
    </svg>
  );
}
