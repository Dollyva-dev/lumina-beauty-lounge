"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const underline =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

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
      gsap.from(".hero-word", {
        yPercent: 105,
        duration: 1.5,
        ease: "power4.out",
        delay: 0.3,
      });

      gsap.from(".hero-fade", {
        opacity: 0,
        y: 16,
        duration: 1,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.9,
      });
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
      <div
        className="hero-bg absolute inset-x-0 -top-[5%] h-[110%] bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero/lounge-hero.webp')" }}
      />

      {/* Small shade rising from the bottom only */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-[#1E1B18]/80 via-[#1E1B18]/35 to-transparent" />

      <div className="relative z-10 h-full mx-auto max-w-[1600px] px-5 sm:px-10 pb-6 sm:pb-10 flex flex-col justify-end">
        {/* Supporting text sits above the wordmark */}
        <div className="hero-fade mb-6 sm:mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6 font-sans">
          <div className="max-w-md space-y-3">
            <p className="serif-heading italic text-2xl sm:text-3xl text-[#B88A68]">
              Beauty Lounge for women, in Colombo
            </p>
            <p className="text-sm sm:text-base leading-relaxed font-light text-[#FAF7F2]/85">
              Signature hair artistry, indulgent skin therapies and bridal couture, in a
              lounge made for you to stay a while.
            </p>
          </div>

          <div className="flex items-center gap-8 text-sm">
            <a
              href="#services"
              className="rounded-full bg-[#FAF7F2] px-7 py-3.5 font-medium text-[#1E1B18] hover:bg-[#B88A68] transition-colors duration-500"
            >
              See treatments
            </a>
            <a href="#bridal" className={underline}>
              Bridal
            </a>
          </div>
        </div>

        {/* Wordmark lifted cleanly above the bottom edge */}
        <h1 className="overflow-hidden pb-1 sm:pb-2">
          <span className="hero-word serif-heading block text-[clamp(5rem,24vw,22rem)] leading-[0.84] font-medium tracking-[-0.03em]">
            Lumina
          </span>
        </h1>
      </div>
    </section>
  );
}

export default Hero;