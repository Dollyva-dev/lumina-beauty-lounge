"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Plus } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { CATEGORIES, SERVICES } from "@/data/salon";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const CATEGORY_IMAGES: Record<string, string> = {
  "Hair & Color": "/images/services/hair-balayage.webp",
  "Facials & Skin": "/images/services/facial-glow.webp",
  "Nails & Lashes": "/images/services/nail-artistry.webp",
};

const toNumber = (price: string) => Number(price.replace(/[^\d]/g, "")) || 0;

export function ServiceMenu() {
  const { toggleService, selectedServices, setIsDrawerOpen } = useBooking();
  const [openMobile, setOpenMobile] = useState<string[]>([CATEGORIES[0]]);
  const [activeDesktop, setActiveDesktop] = useState(CATEGORIES[0]);
  const [isDesktop, setIsDesktop] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const handleCategoryClick = (cat: string) => {
    if (isDesktop) {
      setActiveDesktop(cat);
    } else {
      // On mobile, expand the clicked category without closing earlier ones
      setOpenMobile((prev) => (prev.includes(cat) ? prev : [...prev, cat]));
      setTimeout(() => ScrollTrigger.refresh(), 950);
    }
  };

  const handleHeaderClick = (cat: string) => {
    if (!isDesktop) {
      setOpenMobile((prev) => prev.filter((c) => c !== cat));
      setTimeout(() => ScrollTrigger.refresh(), 950);
    }
  };

  const total = selectedServices.reduce((sum, s) => sum + toNumber(s.price), 0);
  const showBar = selectedServices.length > 0;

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

      gsap.from(".strip", {
        clipPath: "inset(100% 0 0 0)",
        duration: 1.3,
        stagger: 0.12,
        ease: "power4.inOut",
        scrollTrigger: { trigger: ".strips", start: "top 85%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!barRef.current) return;
    gsap.to(barRef.current, {
      y: showBar ? 0 : 140,
      opacity: showBar ? 1 : 0,
      duration: 0.6,
      ease: showBar ? "power4.out" : "power3.in",
    });
  }, [showBar]);

  return (
    <section ref={sectionRef} id="services" className="bg-[#1E1B18] text-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1600px] px-5 sm:px-10">
        <div className="grid lg:grid-cols-12 gap-10 mb-14 md:mb-20">
          <h2 className="lg:col-span-8 serif-heading text-[clamp(3.5rem,12vw,11rem)] leading-[0.88] tracking-tight">
            <Lines lines={["The menu"]} />
          </h2>
          <p className="lg:col-span-3 lg:col-start-10 self-end font-sans text-sm leading-relaxed font-light text-[#FAF7F2]/60">
            Open a category, then tap the treatments you want. We&apos;ll turn them into one WhatsApp request.
          </p>
        </div>

        {/* Expanding strips: one per category */}
        <div className="strips flex flex-col lg:flex-row gap-2 lg:h-[80vh] lg:min-h-[600px]">
          {CATEGORIES.map((cat) => {
            const isOpen = isDesktop ? activeDesktop === cat : openMobile.includes(cat);
            const services = SERVICES.filter((s) => s.category === cat);
            const pickedHere = selectedServices.filter((s) => s.category === cat).length;

            return (
              <div
                key={cat}
                className={`strip relative overflow-hidden bg-[#2a2622] transition-[flex-grow,min-height] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] lg:min-h-0 ${
                  isOpen ? "min-h-[38rem] lg:flex-[6]" : "min-h-[5.5rem] lg:flex-[1]"
                }`}
              >
                {/* Image */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? "scale-100" : "scale-125"
                  }`}
                >
                  <Image
                    src={CATEGORY_IMAGES[cat]}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className="object-cover object-center"
                  />
                </div>
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    isOpen
                      ? "opacity-100 bg-gradient-to-t from-[#1E1B18]/90 via-[#1E1B18]/45 to-[#1E1B18]/10"
                      : "opacity-100 bg-[#1E1B18]/60"
                  }`}
                />

                {/* Collapsed face */}
                <button
                  onClick={() => handleCategoryClick(cat)}
                  aria-expanded={isOpen}
                  aria-label={`Open ${cat}`}
                  tabIndex={isOpen ? -1 : 0}
                  className={`absolute inset-0 z-20 flex items-center justify-between lg:flex-col-reverse lg:items-center lg:justify-between px-5 py-4 lg:px-0 lg:py-8 transition-opacity duration-500 cursor-pointer ${
                    isOpen ? "opacity-0 pointer-events-none" : "opacity-100 delay-300 hover:bg-[#1E1B18]/20"
                  }`}
                >
                  <span className="serif-heading text-2xl lg:text-3xl lg:[writing-mode:vertical-rl] lg:rotate-180 whitespace-nowrap">
                    {cat}
                  </span>
                  <span
                    className={`inline-flex h-7 min-w-7 items-center justify-center rounded-full px-2 font-sans text-xs tabular-nums ${
                      pickedHere > 0 ? "bg-[#B88A68] text-[#1E1B18]" : "border border-[#FAF7F2]/40"
                    }`}
                  >
                    {pickedHere > 0 ? pickedHere : services.length}
                  </span>
                </button>

                {/* Open face */}
                <div
                  className={`absolute inset-0 z-10 flex flex-col justify-between p-6 md:p-10 transition-opacity duration-700 ${
                    isOpen ? "opacity-100 delay-500" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <h3
                    onClick={() => handleHeaderClick(cat)}
                    className="serif-heading text-4xl md:text-6xl leading-none tracking-tight lg:min-w-[520px] cursor-pointer lg:cursor-default"
                  >
                    {cat}
                  </h3>

                  <ul className="lg:min-w-[520px] border-t border-[#FAF7F2]/30">
                    {services.map((service) => {
                      const isSelected = selectedServices.some((s) => s.id === service.id);
                      return (
                        <li key={service.id} className="border-b border-[#FAF7F2]/30">
                          <button
                            onClick={() => toggleService(service)}
                            aria-pressed={isSelected}
                            tabIndex={isOpen ? 0 : -1}
                            className="group w-full text-left py-4 md:py-5 flex items-center gap-4 md:gap-6 cursor-pointer"
                          >
                            <span className="flex-1 min-w-0">
                              <span
                                className={`serif-heading block text-xl md:text-3xl leading-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 ${
                                  isSelected ? "text-[#B88A68] italic" : ""
                                }`}
                              >
                                {service.name}
                              </span>
                              <span className="mt-1 block font-sans text-xs md:text-sm font-light leading-relaxed text-[#FAF7F2]/70 max-w-md">
                                {service.description}
                              </span>
                            </span>

                            <span className="text-right font-sans shrink-0">
                              <span className="block serif-heading text-lg md:text-2xl whitespace-nowrap">
                                {service.price}
                              </span>
                              <span className="block text-xs text-[#FAF7F2]/60 mt-0.5">{service.duration}</span>
                            </span>

                            <span
                              className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-500 ${
                                isSelected
                                  ? "bg-[#B88A68] border-[#B88A68] text-[#1E1B18]"
                                  : "border-[#FAF7F2]/40 group-hover:bg-[#FAF7F2] group-hover:text-[#1E1B18]"
                              }`}
                            >
                              {isSelected ? <Check className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                            </span>
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selection bar: appears while you are on the menu */}
      <div
        ref={barRef}
        style={{ transform: "translateY(140px)", opacity: 0 }}
        className={`fixed bottom-5 inset-x-0 z-30 flex justify-center px-4 ${showBar ? "" : "pointer-events-none"}`}
      >
        <div className="flex items-center gap-5 sm:gap-8 rounded-full bg-[#FAF7F2] text-[#1E1B18] py-2 pl-6 pr-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.5)] font-sans text-sm">
          <span className="tabular-nums">
            {selectedServices.length} selected
            <span className="text-[#1E1B18]/50"> · about Rs. {total.toLocaleString("en-US")}</span>
          </span>
          <button
            onClick={() => setIsDrawerOpen(true)}
            className="cursor-pointer rounded-full bg-[#1E1B18] px-6 py-3 font-medium text-[#FAF7F2] hover:bg-[#B88A68] transition-colors duration-500"
          >
            Review request
          </button>
        </div>
      </div>
    </section>
  );
}

export default ServiceMenu;