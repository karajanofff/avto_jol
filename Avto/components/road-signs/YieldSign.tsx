import type { SignSvgProps } from "./types";

export function YieldSign({ className, title = "Jol beriń" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <polygon points="60,106 12,20 108,20" fill="#ffffff" stroke="#dc2626" strokeWidth="10" strokeLinejoin="round" />
      <polygon points="60,87 31,35 89,35" fill="#ffffff" stroke="#f8fafc" strokeWidth="3" />
    </svg>
  );
}
