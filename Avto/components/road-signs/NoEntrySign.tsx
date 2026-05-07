import type { SignSvgProps } from "./types";

export function NoEntrySign({ className, title = "Kiriw qadaǵan" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="48" fill="#dc2626" />
      <rect x="25" y="51" width="70" height="18" rx="4" fill="#ffffff" />
    </svg>
  );
}
