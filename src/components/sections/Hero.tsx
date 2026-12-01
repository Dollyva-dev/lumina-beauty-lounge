"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Plus } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const HERO_ACTIONS = [
  { label: "See treatments", href: "#services" },
  { label: "Bridal", href: "#bridal" },
];

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Gentle parallax on the photo
      gsap.to(".hero-bg", {
        yPercent: 10,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Wordmark rises into place from the bottom edge
      gsap.fromTo(
        ".hero-word",
        { yPercent: 105 },
        {
          yPercent: 0,
          duration: 1.5,
          ease: "power4.out",
          delay: 0.3,
        }
      );

      gsap.fromTo(
        ".hero-fade",
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          ease: "power3.out",
          delay: 0.9,
        }
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#1E1B18] text-[#FAF7F2]"
    >
      {/* Bright photo */}
      <div className="hero-bg absolute inset-x-0 -top-[5%] h-[110%]">
        <Image
          src="/images/hero/lounge-hero.webp"
          alt="Lumina Beauty Lounge interior in Colombo"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
          className="object-cover object-center"
        />
      </div>

      {/* Editorial shade rising from the bottom + soft bottom-left vignette for text legibility */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[65%] bg-gradient-to-t from-[#1E1B18]/92 via-[#1E1B18]/55 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_18%_78%,rgba(30,27,24,0.68)_0%,rgba(30,27,24,0.3)_50%,transparent_78%)]"
      />

      <div className="relative z-10 h-full mx-auto max-w-[1600px] px-5 sm:px-10 flex flex-col justify-end">
        {/* Supporting text sits above the wordmark */}
        <div className="hero-fade mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6 font-sans">
          <div className="max-w-md space-y-3">
            <p className="serif-heading italic text-2xl sm:text-3xl font-bold text-[#FAF7F2] [text-shadow:0_2px_18px_rgba(0,0,0,0.55)]">
              Beauty Lounge for women
            </p>
            <p className="text-sm sm:text-base leading-relaxed font-normal text-[#FAF7F2]/95 [text-shadow:0_2px_14px_rgba(0,0,0,0.55)]">
              Signature hair artistry, indulgent skin therapies and bridal couture, in a
              lounge made for you to stay a while.
            </p>
          </div>

          <div className="flex flex-col gap-3 w-full sm:w-60 text-sm">
            {HERO_ACTIONS.map((action) => (
              <a
                key={action.href}
                href={action.href}
                className="group relative overflow-hidden inline-flex items-center justify-between gap-4 rounded-full bg-[#FAF7F2] pl-6 pr-2.5 py-2.5 font-medium text-[#1E1B18]"
              >
                {/* Radial bronze fill expanding smoothly from the + badge */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 top-1/2 h-8 w-8 -translate-y-1/2 rounded-full bg-[#B88A68] scale-0 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[18]"
                />

                <span className="relative z-10 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:text-[#FAF7F2] group-hover:tracking-[0.02em]">
                  {action.label}
                </span>

                {/* Circular + badge that inverts and rotates 90° on hover */}
                <span
                  aria-hidden="true"
                  className="relative z-10 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1E1B18] text-[#FAF7F2] transition-colors duration-500 group-hover:bg-[#FAF7F2] group-hover:text-[#1E1B18]"
                >
                  <Plus
                    className="w-4 h-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90"
                    strokeWidth={1.75}
                  />
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Wordmark pinned to the very bottom edge */}
        <h1 className="overflow-hidden translate-y-[0.14em] sm:translate-y-[0.54em]">
          <span className="hero-word serif-heading block text-[clamp(3.6rem,22vw,5.5rem)] sm:text-[clamp(6rem,26vw,26rem)] leading-[0.84] sm:leading-[0.76] font-bold tracking-[-0.04em] whitespace-nowrap">
            Lumina
          </span>
        </h1>
      </div>
    </section>
  );
}

export default Hero;