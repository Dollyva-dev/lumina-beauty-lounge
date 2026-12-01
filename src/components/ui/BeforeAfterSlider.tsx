"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel?: string;
  afterLabel?: string;
  className?: string;
}

export function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = "Before",
  afterLabel = "After",
  className = "",
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unsupported
    }
    handleMove(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    isDragging.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerMove={handlePointerMove}
      className={`relative select-none touch-none overflow-hidden rounded-2xl cursor-ew-resize ${className}`}
    >
      {/* After image (Background) */}
      <Image
        src={afterImage}
        alt={afterLabel}
        fill
        sizes="100vw"
        draggable={false}
        className="object-cover object-center pointer-events-none"
      />
      <span className="absolute top-4 right-4 z-10 bg-[#1E1B18]/70 backdrop-blur-sm text-[#FAF7F2] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-sans">
        {afterLabel}
      </span>

      {/* Before image (Clipped foreground) */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
        }}
      >
        <Image
          src={beforeImage}
          alt={beforeLabel}
          fill
          sizes="100vw"
          draggable={false}
          className="object-cover object-center pointer-events-none"
        />
      </div>
      <span className="absolute top-4 left-4 z-10 bg-[#1E1B18]/70 backdrop-blur-sm text-[#FAF7F2] text-[10px] uppercase tracking-widest px-3 py-1 rounded-full font-sans">
        {beforeLabel}
      </span>

      {/* Slider divider */}
      <div
        className="absolute inset-y-0 w-0.5 bg-[#FAF7F2] shadow-[0_0_12px_rgba(0,0,0,0.5)] z-20"
        style={{ left: `${sliderPosition}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 md:w-8 md:h-8 rounded-full bg-[#FAF7F2] border-2 border-[#B88A68] flex items-center justify-center text-xs md:text-[10px] text-[#1E1B18] font-bold shadow-md">
          ↔
        </div>
      </div>
    </div>
  );
}

export default BeforeAfterSlider;
