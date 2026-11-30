"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquare } from "lucide-react";
import { BRIDAL_PACKAGES } from "@/data/salon";
import { getBridalInquiryLink } from "@/lib/whatsapp";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// One photo per tier. Same placeholder for now: swap each path later.
const PLACEHOLDER = "/images/services/bridal-dressing.webp";
const TIER_IMAGES: Record<string, string> = Object.fromEntries(
  BRIDAL_PACKAGES.map((p) => [p.id, PLACEHOLDER])
);

const toNumber = (price: string) => Number(price.replace(/[^\d]/g, "")) || 0;
const formatPrice = (n: number) => `Rs. ${Math.round(n).toLocaleString("en-US")}`;

export function BridalPackages() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);

  const sectionRef = useRef<HTMLElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const priceRef = useRef<HTMLSpanElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const started = useRef(false);
  const firstRender = useRef(true);

  const pkg = BRIDAL_PACKAGES[active];

  const playDetails = (index: number) => {
    const target = toNumber(BRIDAL_PACKAGES[index].price);
    const proxy = { v: 0 };
    gsap.to(proxy, {
      v: target,
      duration: 1.4,
      ease: "power3.out",
      onUpdate: () => {
        if (priceRef.current) priceRef.current.textContent = formatPrice(proxy.v);
      },
    });
    if (listRef.current) {
      gsap.fromTo(
        listRef.current.children,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, delay: 0.25, ease: "power3.out" }
      );
    }
  };

  // Heading reveal + first play when the section arrives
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

      if (listRef.current) gsap.set(listRef.current.children, { opacity: 0 });
      if (priceRef.current) priceRef.current.textContent = formatPrice(0);

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top 55%",
        once: true,
        onEnter: () => {
          started.current = true;
          playDetails(0);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Switching tiers: circle of the new photo opens, price counts up, list re-enters
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const img = imageRefs.current[active];
    if (img) {
      gsap.fromTo(
        img,
        { clipPath: "circle(0% at 18% 78%)", scale: 1.15 },
        { clipPath: "circle(150% at 18% 78%)", scale: 1, duration: 1.4, ease: "power4.inOut" }
      );
    }
    if (started.current) playDetails(active);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active]);

  const choose = (i: number) => {
    if (i === active) return;
    setPrev(active);
    setActive(i);
  };

  return (
    <section
      ref={sectionRef}
      id="bridal"
      className="relative min-h-[100svh] overflow-hidden bg-[#1E1B18] text-[#FAF7F2] py-28 md:py-36 flex"
    >
      {/* Photos, stacked: the chosen tier's photo opens as a circle over the last */}
      <div className="absolute inset-0" aria-hidden="true">
        {BRIDAL_PACKAGES.map((p, i) => (
          <div
            key={p.id}
            ref={(el) => {
              imageRefs.current[i] = el;
            }}
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('${TIER_IMAGES[p.id]}')`,
              zIndex: i === active ? 2 : i === prev ? 1 : 0,
            }}
          />
        ))}
        <div className="absolute inset-0 z-[3] bg-gradient-to-b from-[#1E1B18]/55 via-[#1E1B18]/35 to-[#1E1B18]/90" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-5 sm:px-10 flex flex-col justify-between gap-16">
        {/* Top: heading */}
        <div className="grid lg:grid-cols-12 gap-8">
          <h2 className="lg:col-span-8 serif-heading text-[clamp(4rem,14vw,13rem)] leading-[0.85] tracking-tight">
            <Lines lines={["Bridal"]} />
          </h2>
          <p className="lg:col-span-3 lg:col-start-10 self-end font-sans text-sm leading-relaxed font-light text-[#FAF7F2]/80">
            Choose how much of the day you want us to hold. We&apos;ll keep your glow steady from the first photo to the last dance.
          </p>
        </div>

        {/* Bottom: tier selector + details */}
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-end">
          <div className="lg:col-span-6 max-w-xl">
            <p id="tier-label" className="mb-4 font-sans text-sm text-[#FAF7F2]/80">
              Choose a tier to see what&apos;s included
            </p>
            <div role="radiogroup" aria-labelledby="tier-label" className="flex flex-col gap-3">
              {BRIDAL_PACKAGES.map((p, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={p.id}
                    role="radio"
                    aria-checked={isActive}
                    onClick={() => choose(i)}
                    className={`group flex items-center gap-4 md:gap-5 rounded-2xl border px-5 py-4 md:px-6 md:py-5 text-left cursor-pointer backdrop-blur-sm transition-all duration-500 ${
                      isActive
                        ? "bg-[#FAF7F2] border-[#FAF7F2] text-[#1E1B18]"
                        : "bg-[#1E1B18]/35 border-[#FAF7F2]/40 hover:bg-[#FAF7F2]/15 hover:border-[#FAF7F2]"
                    }`}
                  >
                    {/* Radio dot */}
                    <span
                      aria-hidden="true"
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                        isActive ? "border-[#B88A68]" : "border-[#FAF7F2]/60 group-hover:border-[#FAF7F2]"
                      }`}
                    >
                      <span
                        className={`h-2.5 w-2.5 rounded-full bg-[#B88A68] transition-transform duration-500 ${
                          isActive ? "scale-100" : "scale-0"
                        }`}
                      />
                    </span>

                    <span className="flex-1 min-w-0">
                      <span className="serif-heading block text-xl md:text-3xl leading-tight">{p.name}</span>
                      <span
                        className={`mt-1 block font-sans text-xs ${
                          isActive ? "text-[#1E1B18]/60" : "text-[#FAF7F2]/70"
                        }`}
                      >
                        {isActive ? "Showing now" : "Tap to view"}
                      </span>
                    </span>

                    <span className="font-sans text-sm md:text-base font-medium whitespace-nowrap">{p.price}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-5 lg:col-start-8 space-y-8">
            <span
              ref={priceRef}
              aria-label={pkg.price}
              className="serif-heading block text-[clamp(3rem,7vw,6.5rem)] leading-none tracking-tight tabular-nums"
            />

            <ul ref={listRef} className="border-t border-[#FAF7F2]/30 font-sans text-sm font-light">
              {pkg.includes.map((inc) => (
                <li key={inc} className="py-3 border-b border-[#FAF7F2]/20 text-[#FAF7F2]/90">
                  {inc}
                </li>
              ))}
            </ul>

            <a
              href={getBridalInquiryLink(pkg.name)}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex items-center gap-3 rounded-full bg-[#FAF7F2] px-7 py-3.5 font-sans text-sm font-medium text-[#1E1B18] hover:bg-[#B88A68] transition-colors duration-500`}
            >
              <MessageSquare className="w-4 h-4" /> Ask about this tier
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default BridalPackages;