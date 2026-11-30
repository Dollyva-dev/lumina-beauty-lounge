"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useBooking } from "@/context/BookingContext";
import { SALON_INFO } from "@/data/salon";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface NavItem {
  label: string;
  note: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Lounge", note: "Our space", href: "#about" },
  { label: "Menu", note: "Treatments and prices", href: "#services" },
  { label: "Bridal", note: "Wedding packages", href: "#bridal" },
  { label: "Lookbook", note: "Client transformations", href: "#gallery" },
  { label: "Words", note: "What clients say", href: "#testimonials" },
  { label: "Contact", note: "Find us in Colombo 03", href: "#location" },
];

export default function Navbar() {
  const { selectedServices, setIsDrawerOpen } = useBooking();
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [time, setTime] = useState("");

  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bagCountRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);

  // 1. Entrance + section spy
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -16 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out", delay: 0.3 }
      );

      NAV_ITEMS.forEach((item, index) => {
        const section = document.querySelector(item.href);
        if (!section) return;
        ScrollTrigger.create({
          trigger: section,
          start: "top 45%",
          end: "bottom 45%",
          onEnter: () => setActiveIndex(index),
          onEnterBack: () => setActiveIndex(index),
        });
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  // 2. Colombo clock
  useEffect(() => {
    const tick = () =>
      setTime(
        new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: "Asia/Colombo",
        }).format(new Date())
      );
    tick();
    const id = setInterval(tick, 15000);
    return () => clearInterval(id);
  }, []);

  // 3. Bag count pop
  useEffect(() => {
    if (!bagCountRef.current || selectedServices.length === 0) return;
    gsap.fromTo(
      bagCountRef.current,
      { y: -6, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
    );
  }, [selectedServices.length]);

  // 4. Curtain menu
  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;
    const lines = panel.querySelectorAll(".m-line");
    const info = panel.querySelectorAll(".m-info");

    if (menuOpen) {
      document.body.style.overflow = "hidden";
      gsap.set(panel, { visibility: "visible" });
      gsap
        .timeline()
        .to(panel, {
          yPercent: 0,
          duration: 1,
          ease: "power4.inOut",
          overwrite: "auto",
        })
        .to(
          panel,
          { borderBottomLeftRadius: "0%", borderBottomRightRadius: "0%", duration: 0.6, ease: "power2.out" },
          "-=0.35"
        )
        .fromTo(lines, { yPercent: 115 }, { yPercent: 0, duration: 0.9, stagger: 0.07, ease: "power4.out" }, "-=0.7")
        .fromTo(info, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08 }, "-=0.6");
    } else {
      document.body.style.overflow = "";
      gsap.to(panel, {
        yPercent: -100,
        borderBottomLeftRadius: "50%",
        borderBottomRightRadius: "50%",
        duration: 0.8,
        ease: "power4.inOut",
        overwrite: "auto",
        onComplete: () => {
          gsap.set(panel, { visibility: "hidden" });
        },
      });
    }

    if (labelRef.current) {
      gsap.to(labelRef.current, {
        yPercent: menuOpen ? -50 : 0,
        duration: 0.5,
        ease: "power3.inOut",
      });
    }
  }, [menuOpen]);

  // 5. Initial hidden state and cleanup
  useEffect(() => {
    if (panelRef.current) {
      gsap.set(panelRef.current, {
        yPercent: -100,
        borderBottomLeftRadius: "50%",
        borderBottomRightRadius: "50%",
        visibility: "hidden",
      });
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, []);

  const linkUnderline =
    "relative after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

  return (
    <>
      {/* HEADER: no boxes, no borders. Blend mode keeps it legible over any section. */}
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-50 mix-blend-difference text-white pointer-events-none"
      >
        <div className="mx-auto max-w-[1600px] grid grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-10 py-5 sm:py-7 font-sans text-[13px]">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            aria-label="Lumina Beauty Lounge home"
            className="pointer-events-auto justify-self-start serif-heading text-[22px] sm:text-[26px] font-medium tracking-tight leading-none"
          >
            Lumina
          </a>

          <span
            className="hidden md:block tabular-nums text-white/80"
            aria-label="Local time in Colombo"
          >
            Colombo {time}
          </span>

          <div className="pointer-events-auto col-start-3 justify-self-end flex items-center gap-5 sm:gap-8">
            <a href="#services" className={`hidden sm:inline ${linkUnderline}`}>
              Reserve
            </a>

            <button
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`Open selected treatments (${selectedServices.length})`}
              className={`cursor-pointer ${linkUnderline}`}
            >
              Vanity{" "}
              <span ref={bagCountRef} className="inline-block tabular-nums">
                ({selectedServices.length})
              </span>
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              className="cursor-pointer h-[1.2em] overflow-hidden text-left leading-[1.2em]"
            >
              <span ref={labelRef} className="flex flex-col">
                <span>Menu</span>
                <span>Close</span>
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* CURTAIN MENU */}
      <div
        id="site-menu"
        ref={panelRef}
        className="fixed inset-0 z-40 bg-[#FAF7F2] text-[#1E1B18] flex flex-col justify-between overflow-hidden px-5 sm:px-10 pt-24 sm:pt-28 pb-8"
      >
        <ul
          className="flex flex-col"
          onMouseLeave={() => setHoverIndex(null)}
        >
          {NAV_ITEMS.map((item, idx) => {
            const dimmed = hoverIndex !== null && hoverIndex !== idx;
            return (
              <li key={item.href} className="overflow-hidden">
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  onMouseEnter={() => setHoverIndex(idx)}
                  onFocus={() => setHoverIndex(idx)}
                  onBlur={() => setHoverIndex(null)}
                  className={`m-line group flex items-baseline justify-between gap-6 transition-opacity duration-500 ${
                    dimmed ? "opacity-20" : "opacity-100"
                  }`}
                >
                  <span
                    className={`serif-heading text-[clamp(3rem,11vw,9.5rem)] leading-[1.02] tracking-tight transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-4 group-hover:italic ${
                      activeIndex === idx ? "text-[#B88A68]" : ""
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="hidden sm:block font-sans text-sm text-[#1E1B18]/55 text-right">
                    {item.note}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 font-sans text-sm">
          <div className="m-info flex flex-col gap-1 text-[#1E1B18]/65">
            <span>Ladies-only sanctuary, Colombo 03</span>
            <span>{SALON_INFO.hours}</span>
          </div>

          <div className="m-info flex items-center gap-8">
            <a
              href={`https://wa.me/${SALON_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className={linkUnderline}
            >
              WhatsApp
            </a>
            <a
              href="#services"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-[#1E1B18] px-7 py-3.5 text-[#FAF7F2] hover:bg-[#B88A68] transition-colors duration-500"
            >
              Reserve a treatment
            </a>
          </div>
        </div>
      </div>
    </>
  );
}