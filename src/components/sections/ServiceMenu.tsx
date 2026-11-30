"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Plus } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { CATEGORIES, SERVICES } from "@/data/salon";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function ServiceMenu() {
  const { toggleService, selectedServices } = useBooking();
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0] ?? "Hair & Color");
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  // Line reveals
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".lines").forEach((el) => {
        gsap.from(el.querySelectorAll(".line"), {
          yPercent: 110,
          duration: 1.1,
          stagger: 0.1,
          ease: "power4.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Price list re-enters when the category changes
  useEffect(() => {
    if (!listRef.current) return;
    gsap.fromTo(
      listRef.current.children,
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, stagger: 0.06, ease: "power3.out" }
    );
  }, [activeCategory]);

  return (
    <section ref={sectionRef} id="services" className="bg-[#1E1B18] text-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-16 md:mb-24">
          <h2 className="lg:col-span-7 serif-heading text-[clamp(3rem,9vw,8rem)] leading-[0.95] tracking-tight">
            <Lines lines={["The menu"]} />
          </h2>
          <p className="lg:col-span-4 lg:col-start-9 self-end font-sans text-sm leading-relaxed font-light text-[#FAF7F2]/60">
            Tap the treatments you want. We&apos;ll turn them into a single WhatsApp request for the right time slot.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-10 gap-y-3 mb-12 md:mb-16">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`serif-heading text-2xl md:text-4xl transition-colors duration-500 cursor-pointer ${
                activeCategory === cat
                  ? "text-[#FAF7F2] italic"
                  : "text-[#FAF7F2]/30 hover:text-[#FAF7F2]/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <ul ref={listRef} className="border-t border-[#FAF7F2]/15">
          {SERVICES.filter((s) => s.category === activeCategory).map((service) => {
            const isSelected = selectedServices.some((s) => s.id === service.id);
            return (
              <li key={service.id} className="border-b border-[#FAF7F2]/15">
                <button
                  onClick={() => toggleService(service)}
                  aria-pressed={isSelected}
                  className="group w-full text-left py-7 md:py-9 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_auto] items-center gap-x-6 md:gap-x-12 gap-y-2 cursor-pointer"
                >
                  <span className="block">
                    <span
                      className={`serif-heading block text-3xl md:text-5xl leading-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-3 ${
                        isSelected ? "text-[#B88A68] italic" : ""
                      }`}
                    >
                      {service.name}
                    </span>
                    <span className="mt-2 block max-w-xl font-sans text-sm font-light leading-relaxed text-[#FAF7F2]/55">
                      {service.description}
                    </span>
                  </span>

                  <span className="hidden md:block text-right font-sans">
                    <span className="block serif-heading text-2xl text-[#FAF7F2]">
                      {service.price}
                    </span>
                    <span className="block text-xs text-[#FAF7F2]/50 mt-1">
                      {service.duration}
                    </span>
                  </span>

                  <span
                    className={`row-span-1 md:row-auto inline-flex h-12 w-12 items-center justify-center rounded-full border transition-all duration-500 ${
                      isSelected
                        ? "bg-[#B88A68] border-[#B88A68] text-[#1E1B18]"
                        : "border-[#FAF7F2]/30 text-[#FAF7F2] group-hover:bg-[#FAF7F2] group-hover:text-[#1E1B18]"
                    }`}
                  >
                    {isSelected ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </span>

                  <span className="md:hidden col-span-2 flex items-baseline gap-3 font-sans">
                    <span className="serif-heading text-xl">{service.price}</span>
                    <span className="text-xs text-[#FAF7F2]/50">{service.duration}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default ServiceMenu;
