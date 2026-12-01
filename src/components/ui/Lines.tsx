import type { ReactNode } from "react";

interface LinesProps {
  lines: ReactNode[];
  className?: string;
}

export function Lines({ lines, className = "" }: LinesProps) {
  return (
    <span className={`lines block ${className}`}>
      {lines.map((l, i) => (
        <span
          key={i}
          className="block overflow-hidden pt-[0.15em] pb-[0.25em] -mt-[0.15em] -mb-[0.25em]"
        >
          <span className="line block will-change-transform">{l}</span>
        </span>
      ))}
    </span>
  );
}

export default Lines;
