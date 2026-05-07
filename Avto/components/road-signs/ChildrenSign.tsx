import type { SignSvgProps } from "./types";

export function ChildrenSign({ className, title = "Balalar" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <polygon points="60,10 110,98 10,98" fill="#facc15" stroke="#dc2626" strokeWidth="8" strokeLinejoin="round" />
      <circle cx="49" cy="47" r="6" fill="#111827" />
      <circle cx="70" cy="43" r="6" fill="#111827" />
      <path d="M49 55 L42 73 L33 87 M49 55 L60 70 M70 51 L77 70 L88 85 M70 51 L59 69 M43 63 H76" stroke="#111827" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
