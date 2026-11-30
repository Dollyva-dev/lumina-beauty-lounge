"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Star } from "lucide-react";
import { TESTIMONIALS } from "@/data/salon";

const underline =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

export function Testimonials() {
  const [quote, setQuote] = useState(0);
  const quoteRef = useRef<HTMLDivElement>(null);

  // Quote slide animation
  useEffect(() => {
    if (quoteRef.current) {
      gsap.fromTo(
        quoteRef.current,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power3.out" }
      );
    }
    if (TESTIMONIALS.length < 2) return;
    const id = setTimeout(() => setQuote((q) => (q + 1) % TESTIMONIALS.length), 9000);
    return () => clearTimeout(id);
  }, [quote]);

  const current = TESTIMONIALS[quote];

  return (
    <section id="testimonials" className="bg-[#F1EBE1] py-28 md:py-44">
      <div className="mx-auto max-w-[1100px] px-5 sm:px-10">
        <h2 className="sr-only">What clients say</h2>
        {current && (
          <div ref={quoteRef} className="min-h-[340px] md:min-h-[420px]">
            <div className="flex gap-1 mb-8" aria-label={`${current.rating} out of 5 stars`}>
              {[...Array(current.rating)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-[#B88A68] fill-[#B88A68]" />
              ))}
            </div>
            <p className="serif-heading italic text-[clamp(1.75rem,4.6vw,4rem)] leading-[1.15] tracking-tight text-[#1E1B18]">
              &ldquo;{current.text}&rdquo;
            </p>
            <p className="mt-10 font-sans text-sm text-[#1E1B18]">
              {current.name}
              <span className="text-[#1E1B18]/55">, {current.role}</span>
            </p>
          </div>
        )}

        {TESTIMONIALS.length > 1 && (
          <div className="mt-12 flex items-center justify-between font-sans text-sm border-t border-[#B88A68]/30 pt-6">
            <span className="tabular-nums text-[#1E1B18]/55">
              {quote + 1} of {TESTIMONIALS.length}
            </span>
            <button
              onClick={() => setQuote((q) => (q + 1) % TESTIMONIALS.length)}
              className={`cursor-pointer ${underline}`}
            >
              Next voice
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

export default Testimonials;
