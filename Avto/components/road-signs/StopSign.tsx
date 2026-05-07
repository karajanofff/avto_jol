import type { SignSvgProps } from "./types";

export function StopSign({ className, title = "STOP" }: SignSvgProps) {
  return (
    <svg className={className} viewBox="0 0 120 120" role="img" aria-label={title}>
      <polygon points="45,8 75,8 112,45 112,75 75,112 45,112 8,75 8,45" fill="#dc2626" stroke="#ffffff" strokeWidth="6" />
      <polygon points="47,15 73,15 105,47 105,73 73,105 47,105 15,73 15,47" fill="#dc2626" stroke="#b91c1c" strokeWidth="2" />
      <text x="60" y="69" textAnchor="middle" fontSize="24" fontWeight="800" fill="#ffffff">STOP</text>
    </svg>
  );
}
