"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SALON_INFO } from "@/data/salon";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LocationContact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [mapActive, setMapActive] = useState(false);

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

  return (
    <section ref={sectionRef} id="location" className="bg-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-14">
          <h2 className="serif-heading text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.08] tracking-tight text-[#1E1B18]">
            <Lines lines={["We await", "you"]} />
          </h2>
          <dl className="font-sans divide-y divide-[#B88A68]/25 border-y border-[#B88A68]/25">
            {[
              ["Find us", SALON_INFO.address],
              ["Open", SALON_INFO.hours],
              ["Book by phone", SALON_INFO.phone],
            ].map(([k, v]) => (
              <div key={k} className="py-5 grid grid-cols-[120px_1fr] gap-4">
                <dt className="text-sm text-[#1E1B18]/50">{k}</dt>
                <dd className="text-base text-[#1E1B18]">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          onMouseLeave={() => setMapActive(false)}
          data-lenis-prevent={mapActive ? "" : undefined}
          className="relative lg:col-span-7 h-[420px] lg:h-auto lg:min-h-[560px] bg-[#F1EBE1] overflow-hidden rounded-2xl border border-[#B88A68]/15 shadow-inner transform-gpu"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.4358897216!2d79.85623048590088!3d6.9270786000000035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593d6537eb69%3A0x6b2b73a388b394!2sColombo%2003%2C%20Colombo!5e0!3m2!1sen!2slk!4v1700000000000"
            className={`w-full h-full border-0 ${
              mapActive ? "pointer-events-auto" : "pointer-events-none"
            }`}
            allowFullScreen
            loading="lazy"
            title="Map of Lumina Beauty Lounge in Colombo 03"
          />

          {!mapActive && (
            <button
              type="button"
              onClick={() => setMapActive(true)}
              aria-label="Enable interactive map"
              className="group absolute inset-0 z-10 cursor-pointer flex items-end justify-end p-4"
            >
              <span className="rounded-full bg-[#1E1B18]/80 backdrop-blur-md px-4 py-2 font-sans text-xs text-[#FAF7F2] border border-[#FAF7F2]/15 transition-colors duration-300 group-hover:bg-[#B88A68] group-hover:text-[#1E1B18]">
                Click to explore map
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

export default LocationContact;
