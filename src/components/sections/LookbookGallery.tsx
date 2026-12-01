"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { galleryItems, transformationPair } from "@/data/gallery";
import { Lines } from "@/components/ui/Lines";
import { BeforeAfterSlider } from "@/components/ui/BeforeAfterSlider";
import { LightboxModal } from "@/components/ui/LightboxModal";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CATEGORIES = ["All", "Hair", "Bridal", "Skin", "Nails"] as const;
type Filter = (typeof CATEGORIES)[number];

// Mixed picture shapes make the wall feel hand-hung, not gridded
const ASPECTS = ["aspect-[3/4]", "aspect-square", "aspect-[4/5]"];
// Each desktop column drifts at its own speed as you scroll
const SPEEDS = [-90, 70, -160];

export function LookbookGallery() {
  const [activeFilter, setActiveFilter] = useState<Filter>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const wallRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "All" ? galleryItems : galleryItems.filter((item) => item.category === activeFilter);

  const countFor = (cat: Filter) =>
    cat === "All" ? galleryItems.length : galleryItems.filter((i) => i.category === cat).length;

  // Headline reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".lines").forEach((el) => {
        gsap.fromTo(
          el.querySelectorAll(".line"),
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.1,
            stagger: 0.1,
            ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 92%", once: true },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  // The wall: pictures wipe open, desktop columns drift at different speeds
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".g-item").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.3,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.utils.toArray<HTMLElement>(".g-col").forEach((col, i) => {
          gsap.to(col, {
            y: SPEEDS[i] ?? 0,
            ease: "none",
            scrollTrigger: { trigger: wallRef.current, start: "top bottom", end: "bottom top", scrub: 0.6 },
          });
        });
      });
    }, wallRef);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      cancelAnimationFrame(raf);
      ctx.revert();
    };
  }, [activeFilter]);

  // A "View" disc follows the cursor over pictures (mouse devices only)
  useEffect(() => {
    const el = cursorRef.current;
    if (!el || !window.matchMedia("(hover: hover)").matches) return;
    gsap.set(el, { xPercent: -50, yPercent: -50, scale: 0 });
    const xTo = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    const move = (e: MouseEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  const showCursor = () => gsap.to(cursorRef.current, { scale: 1, duration: 0.4, ease: "power3.out", overwrite: "auto" });
  const hideCursor = () => gsap.to(cursorRef.current, { scale: 0, duration: 0.3, ease: "power3.in", overwrite: "auto" });

  const renderItem = (item: (typeof galleryItems)[number], idx: number, uniform = false) => (
    <figure key={item.id} className="g-item">
      <button
        onClick={() => setLightboxIndex(idx)}
        onMouseEnter={showCursor}
        onMouseLeave={hideCursor}
        aria-label={`Open ${item.alt}`}
        className="group block w-full text-left cursor-pointer"
      >
        <div className={`relative overflow-hidden bg-[#F1EBE1] ${uniform ? "aspect-[4/5]" : ASPECTS[idx % ASPECTS.length]}`}>
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(max-width: 1024px) 50vw, 33vw"
            className="object-cover object-center saturate-[0.8] transition-all duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105 group-hover:saturate-100"
          />
        </div>
        <figcaption className="mt-3 flex justify-between gap-4 font-sans text-xs">
          <span className="text-[#1E1B18]">{item.alt}</span>
          <span className="text-[#1E1B18]/50 shrink-0">{item.category}</span>
        </figcaption>
      </button>
    </figure>
  );

  return (
    <>
      <section ref={sectionRef} id="gallery" className="bg-[#FAF7F2] pt-28 md:pt-44 pb-28 md:pb-52 border-t border-[#B88A68]/15">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
            <h2 className="lg:col-span-8 serif-heading text-[clamp(2.75rem,7vw,5.5rem)] leading-[1.08] tracking-tight text-[#1E1B18]">
              <Lines lines={["Lookbook", "& artistry"]} />
            </h2>
            <p className="lg:col-span-3 lg:col-start-10 self-end font-sans text-sm leading-relaxed font-light text-[#1E1B18]/70">
              A glimpse of our salon floor: bespoke colour, radiant skin therapies and bridal transformations.
            </p>
          </div>

          {/* Filters */}
          <div role="tablist" aria-label="Filter by category" className="flex flex-wrap gap-x-8 gap-y-2 mb-14 md:mb-20 border-b border-[#B88A68]/25 pb-5">
            {CATEGORIES.map((cat) => {
              const active = activeFilter === cat;
              return (
                <button
                  key={cat}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(cat)}
                  className={`flex items-start gap-1 serif-heading text-2xl md:text-4xl transition-colors duration-500 cursor-pointer ${
                    active ? "text-[#1E1B18] italic" : "text-[#1E1B18]/30 hover:text-[#1E1B18]/70"
                  }`}
                >
                  {cat}
                  <sup className="font-sans not-italic text-xs mt-1 tabular-nums text-[#B88A68]">{countFor(cat)}</sup>
                </button>
              );
            })}
          </div>

          {/* The wall */}
          <div ref={wallRef} key={activeFilter}>
            {/* Mobile and tablet: uniform two-column wall */}
            <div className="lg:hidden grid grid-cols-2 gap-x-3 gap-y-8 items-start">
              {filtered.map((item, idx) => renderItem(item, idx, true))}
            </div>

            {/* Desktop: three columns drifting at different speeds */}
            <div className="hidden lg:grid grid-cols-3 gap-x-10 items-start">
              {[0, 1, 2].map((c) => (
                <div
                  key={c}
                  className={`g-col flex flex-col gap-y-14 ${c === 1 ? "mt-32" : c === 2 ? "mt-12" : ""}`}
                >
                  {filtered.map((item, idx) => (idx % 3 === c ? renderItem(item, idx) : null))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Spotlight: before and after, big and dark */}
      <div className="bg-[#1E1B18] text-[#FAF7F2] py-28 md:py-40">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-10">
          <div className="grid lg:grid-cols-12 gap-10 mb-12 md:mb-16">
            <h3 className="lg:col-span-8 serif-heading text-[clamp(2.5rem,7vw,6.5rem)] leading-[0.95] tracking-tight">
              <Lines lines={[transformationPair.title]} />
            </h3>
            <div className="lg:col-span-3 lg:col-start-10 self-end space-y-4 font-sans text-sm leading-relaxed font-light">
              <p className="text-[#FAF7F2]/70">{transformationPair.description}</p>
              <p className="text-[#B88A68]">Drag the handle to compare before and after.</p>
            </div>
          </div>

          <BeforeAfterSlider
            beforeImage={transformationPair.before}
            afterImage={transformationPair.after}
            className="h-[55vh] md:h-[78vh]"
          />
        </div>
      </div>

      {/* Cursor disc */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[60] flex h-24 w-24 items-center justify-center rounded-full bg-[#FAF7F2] font-sans text-sm font-medium text-[#1E1B18] mix-blend-normal shadow-xl"
        style={{ transform: "scale(0)" }}
      >
        View
      </div>

      <LightboxModal
        items={filtered}
        currentIndex={lightboxIndex}
        onClose={() => {
          setLightboxIndex(null);
          hideCursor();
        }}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </>
  );
}

export default LookbookGallery;