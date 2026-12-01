"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { GalleryItem } from "@/types/salon";

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function LightboxModal({
  items,
  currentIndex,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  useEffect(() => {
    if (currentIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNavigate((currentIndex - 1 + items.length) % items.length);
      if (e.key === "ArrowRight") onNavigate((currentIndex + 1) % items.length);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentIndex, items.length, onClose, onNavigate]);

  if (currentIndex === null || !items[currentIndex]) return null;
  const current = items[currentIndex];

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1B18]/90 backdrop-blur-md flex items-center justify-center p-4">
      <button
        onClick={onClose}
        aria-label="Close image viewer"
        className="absolute top-6 right-6 text-[#FAF7F2] hover:text-[#B88A68] p-2 rounded-full cursor-pointer transition-colors"
      >
        <X className="w-6 h-6" />
      </button>

      {items.length > 1 && (
        <>
          <button
            onClick={() => onNavigate((currentIndex - 1 + items.length) % items.length)}
            aria-label="Previous photo"
            className="absolute left-6 top-1/2 -translate-y-1/2 text-[#FAF7F2] hover:text-[#B88A68] p-3 rounded-full bg-[#1E1B18]/40 hover:bg-[#1E1B18] transition-all cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Next photo"
            className="absolute right-6 top-1/2 -translate-y-1/2 text-[#FAF7F2] hover:text-[#B88A68] p-3 rounded-full bg-[#1E1B18]/40 hover:bg-[#1E1B18] transition-all cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </>
      )}

      <div className="max-w-4xl max-h-[85vh] flex flex-col items-center">
        <div className="relative w-[85vw] max-w-[700px] h-[65vh]">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="(max-width: 768px) 85vw, 700px"
            className="object-contain"
          />
        </div>
        <div className="mt-4 text-center font-sans">
          <p className="text-sm text-[#FAF7F2]">{current.alt}</p>
          <span className="text-xs text-[#B88A68] uppercase tracking-wider">{current.category}</span>
        </div>
      </div>
    </div>
  );
}

export default LightboxModal;
