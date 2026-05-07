import type { SignSvgProps } from "./types";

export function MainRoadSign({ className, title = "Bas jol" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <rect x="24" y="24" width="72" height="72" transform="rotate(45 60 60)" fill="#facc15" stroke="#ffffff" strokeWidth="8" />
      <rect x="31" y="31" width="58" height="58" transform="rotate(45 60 60)" fill="#facc15" stroke="#111827" strokeWidth="2" />
    </svg>
  );
}
