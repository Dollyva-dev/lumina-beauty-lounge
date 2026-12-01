"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const BRANDS = [
  { name: "L'Oréal Professionnel", src: "/brands/loreal.svg" },
  { name: "Dermalogica", src: "/brands/dermalogica.svg" },
  { name: "O·P·I", src: "/brands/opi.svg" },
];

export function BrandStandards() {
  const sectionRef = useRef<HTMLElement>(null);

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

      gsap.utils.toArray<HTMLElement>(".wipe").forEach((el) => {
        gsap.fromTo(
          el,
          { clipPath: "inset(0 0 100% 0)" },
          {
            clipPath: "inset(0 0 0% 0)",
            duration: 1.4,
            ease: "power4.inOut",
            scrollTrigger: { trigger: el, start: "top 85%" },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="about" className="bg-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid lg:grid-cols-12 gap-16 items-center">
        <div className="lg:col-span-5 space-y-10">
          <h2 className="serif-heading text-[clamp(2.5rem,6vw,5.5rem)] leading-[1.08] tracking-tight text-[#1E1B18]">
            <Lines lines={["Where pampering", "becomes high art"]} />
          </h2>
          <p className="font-sans text-base leading-relaxed font-light text-[#1E1B18]/70 max-w-md">
            Tucked away on Elegance Lane, Lumina is Sri Lanka&apos;s sanctuary for beauty.
            Premium organic therapies sit alongside world-class colour, draping and
            aesthetics, so you can step out of the everyday and into a quieter room.
          </p>

          {/* Mobile-only image collage positioned between intro copy and highlights */}
          <div className="lg:hidden relative h-[360px] sm:h-[440px]">
            <div className="wipe absolute right-0 top-0 w-[68%] h-[82%] shadow-lg overflow-hidden">
              <Image
                src="/images/services/hair-balayage.webp"
                alt="Bespoke balayage hair styling at Lumina"
                fill
                sizes="68vw"
                className="object-cover object-center"
              />
            </div>
            <div className="wipe absolute left-0 bottom-0 w-[46%] h-[44%] border-[8px] border-[#FAF7F2] shadow-2xl overflow-hidden">
              <Image
                src="/images/services/facial-glow.webp"
                alt="Luxury facial glow therapy at Lumina"
                fill
                sizes="46vw"
                className="object-cover object-center"
              />
            </div>
          </div>

          <ul className="font-sans text-sm text-[#1E1B18] max-w-md divide-y divide-[#B88A68]/25 border-y border-[#B88A68]/25">
            {[
              "Private luxury bridal suite",
              "Exclusive ladies-only comfort",
              "Hospital-grade sterilisation & hygiene",
            ].map((t) => (
              <li key={t} className="py-4 flex items-center justify-between">
                <span>{t}</span>
                <span className="text-[#B88A68] text-xs">✦</span>
              </li>
            ))}
          </ul>

          {/* Trusted Brand Wordmarks */}
          <div className="pt-2">
            <p className="text-[11px] uppercase tracking-widest text-[#B88A68] font-semibold mb-4">
              Formulated with
            </p>
            <div className="flex flex-wrap items-center gap-8 opacity-60">
              {BRANDS.map((b) => (
                <div key={b.name} className="h-6 w-24 relative grayscale hover:grayscale-0 transition-all">
                  <Image
                    src={b.src}
                    alt={b.name}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="hidden lg:block lg:col-span-7 relative h-[560px] md:h-[720px]">
          <div className="wipe absolute right-0 top-0 w-[68%] h-[82%] shadow-lg overflow-hidden">
            <Image
              src="/images/services/hair-balayage.webp"
              alt="Bespoke balayage hair styling at Lumina"
              fill
              sizes="(min-width: 1024px) 40vw, 68vw"
              className="object-cover object-center"
            />
          </div>
          <div className="wipe absolute left-0 bottom-0 w-[46%] h-[44%] border-[10px] border-[#FAF7F2] shadow-2xl overflow-hidden">
            <Image
              src="/images/services/facial-glow.webp"
              alt="Luxury facial glow therapy at Lumina"
              fill
              sizes="(min-width: 1024px) 27vw, 46vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default BrandStandards;
