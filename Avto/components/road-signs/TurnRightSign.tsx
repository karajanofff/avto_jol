import type { SignSvgProps } from "./types";

export function TurnRightSign({ className, title = "Ońǵa burılıw" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <circle cx="60" cy="60" r="50" fill="#2563eb" />
      <path d="M38 72 H70 C80 72 84 66 84 57 V43" stroke="#ffffff" strokeWidth="12" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M70 43 H92 L81 29 Z" fill="#ffffff" />
    </svg>
  );
}
