"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MessageSquare } from "lucide-react";
import { BRIDAL_PACKAGES } from "@/data/salon";
import { getBridalInquiryLink } from "@/lib/whatsapp";
import { Lines } from "@/components/ui/Lines";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const underline =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

export function BridalPackages() {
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
    <section ref={sectionRef} id="bridal" className="bg-[#FAF7F2] py-28 md:py-44">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 grid lg:grid-cols-12 gap-14">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div
              className="wipe h-[60vh] lg:h-[78vh] bg-cover bg-center shadow-xl"
              style={{ backgroundImage: "url('/images/services/bridal-dressing.webp')" }}
            />
          </div>
        </div>

        <div className="lg:col-span-7 lg:pl-10">
          <h2 className="serif-heading text-[clamp(3rem,8vw,7rem)] leading-[0.95] tracking-tight mb-6">
            <Lines lines={["Bridal", "tiers"]} />
          </h2>
          <p className="font-sans text-base font-light text-[#1E1B18]/65 max-w-md mb-16">
            Choose how much of the day you want us to hold, and we&apos;ll keep your glow steady from the first photo to the last dance.
          </p>

          <div className="border-t border-[#B88A68]/30">
            {BRIDAL_PACKAGES.map((pkg) => (
              <div key={pkg.id} className="py-10 border-b border-[#B88A68]/30 grid md:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <h3 className="serif-heading text-3xl md:text-4xl">{pkg.name}</h3>
                  <span className="serif-heading block text-2xl text-[#B88A68]">{pkg.price}</span>
                </div>
                <div className="space-y-6">
                  <ul className="space-y-2.5 font-sans text-sm font-light text-[#1E1B18]/80">
                    {pkg.includes.map((inc, i) => (
                      <li key={i} className="flex gap-3 items-start">
                        <span className="mt-[0.55em] h-1 w-1 rounded-full bg-[#B88A68] shrink-0" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={getBridalInquiryLink(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 font-sans text-sm font-medium ${underline}`}
                  >
                    <MessageSquare className="w-4 h-4 text-[#B88A68]" /> Ask about this tier
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default BridalPackages;
