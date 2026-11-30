"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SALON_INFO } from "@/data/salon";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function LocationContact() {
  const sectionRef = useRef<HTMLElement>(null);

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

  return (
    <section ref={sectionRef} id="location" className="bg-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5 space-y-14">
          <h2 className="serif-heading text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight">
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

        <div className="lg:col-span-7 h-[420px] lg:h-auto lg:min-h-[560px] bg-[#F1EBE1] overflow-hidden rounded-2xl border border-[#B88A68]/15 shadow-inner">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.4358897216!2d79.85623048590088!3d6.9270786000000035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593d6537eb69%3A0x6b2b73a388b394!2sColombo%2003%2C%20Colombo!5e0!3m2!1sen!2slk!4v1700000000000"
            className="w-full h-full border-0 grayscale contrast-[0.95] opacity-90"
            allowFullScreen
            loading="lazy"
            title="Map of Lumina Beauty Lounge in Colombo 03"
          />
        </div>
      </div>
    </section>
  );
}

export default LocationContact;
