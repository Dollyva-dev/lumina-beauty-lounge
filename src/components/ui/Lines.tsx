import type { ReactNode } from "react";

interface LinesProps {
  lines: ReactNode[];
  className?: string;
}

export function Lines({ lines, className = "" }: LinesProps) {
  return (
    <span className={`lines block ${className}`}>
      {lines.map((l, i) => (
        <span key={i} className="block overflow-hidden pb-[0.1em]">
          <span className="line block">{l}</span>
        </span>
      ))}
    </span>
  );
}

export default Lines;
