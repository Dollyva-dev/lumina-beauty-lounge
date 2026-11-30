import type { ReactNode } from "react";
import { Lines } from "./Lines";

interface SectionHeadingProps {
  eyebrow?: string;
  lines: ReactNode[];
  description?: string;
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  lines,
  description,
  className = "",
  light = false,
}: SectionHeadingProps) {
  return (
    <div className={`space-y-4 ${className}`}>
      {eyebrow && (
        <span className="block text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">
          {eyebrow}
        </span>
      )}
      <h2
        className={`serif-heading text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.02] tracking-tight ${
          light ? "text-[#FAF7F2]" : "text-[#1E1B18]"
        }`}
      >
        <Lines lines={lines} />
      </h2>
      {description && (
        <p
          className={`font-sans text-sm md:text-base leading-relaxed font-light max-w-md ${
            light ? "text-[#FAF7F2]/60" : "text-[#1E1B18]/70"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export { Lines };
export default SectionHeading;
