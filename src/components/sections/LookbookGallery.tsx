"use client";

import { useState } from "react";
import { galleryItems, transformationPair } from "@/data/gallery";
import { Lines } from "@/components/ui/Lines";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { LightboxModal } from "@/components/ui/LightboxModal";

const CATEGORIES = ["All", "Hair", "Bridal", "Skin", "Nails"] as const;

export function LookbookGallery() {
  const [activeFilter, setActiveFilter] = useState<(typeof CATEGORIES)[number]>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = activeFilter === "All"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  return (
    <section id="gallery" className="bg-[#FAF7F2] py-28 md:py-44 border-t border-[#B88A68]/15">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-20">
          <div className="lg:col-span-7">
            <h2 className="serif-heading text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
              <Lines lines={["Lookbook", "& Artistry"]} />
            </h2>
          </div>
          <p className="lg:col-span-4 lg:col-start-9 self-end font-sans text-sm leading-relaxed font-light text-[#1E1B18]/70">
            A glimpse into our salon floor: bespoke color calibrations, radiant skin therapies, and timeless bridal transformations.
          </p>
        </div>

        {/* Filter categories */}
        <div className="flex flex-wrap gap-4 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === cat
                  ? "bg-[#1E1B18] text-[#FAF7F2] border-[#1E1B18]"
                  : "bg-transparent text-[#1E1B18] border-[#B88A68]/30 hover:border-[#1E1B18]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Lookbook Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 mb-20">
          {filtered.map((item, idx) => (
            <div
              key={item.id}
              onClick={() => setLightboxIndex(idx)}
              className="group relative h-80 rounded-2xl overflow-hidden bg-[#F1EBE1] cursor-pointer shadow-sm hover:shadow-xl transition-all duration-500"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url('${item.src}')` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1B18]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="text-[10px] uppercase tracking-widest text-[#B88A68] font-bold">
                  {item.category}
                </span>
                <p className="text-sm text-[#FAF7F2] font-medium mt-1">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Transformation Spotlight */}
        <div className="bg-[#F1EBE1] rounded-3xl p-8 md:p-14 border border-[#B88A68]/20 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">
              Transformation Spotlight
            </span>
            <h3 className="serif-heading text-3xl md:text-4xl text-[#1E1B18]">
              {transformationPair.title}
            </h3>
            <p className="font-sans text-sm font-light text-[#1E1B18]/70 leading-relaxed">
              {transformationPair.description}
            </p>
            <p className="text-xs text-[#B88A68] italic font-serif pt-2">
              Drag slider to inspect color depth & tone alignment.
            </p>
          </div>

          <div className="lg:col-span-7">
            <BeforeAfterSlider
              beforeImage={transformationPair.before}
              afterImage={transformationPair.after}
              className="h-80 md:h-[420px] shadow-2xl border-4 border-[#FAF7F2]"
            />
          </div>
        </div>
      </div>

      <LightboxModal
        items={filtered}
        currentIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </section>
  );
}

export default LookbookGallery;
