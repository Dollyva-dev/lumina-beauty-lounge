"use client";

import { useState, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShoppingBag } from "lucide-react";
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

  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const bagCountRef = useRef<HTMLSpanElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);
  const navBoxRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLSpanElement>(null);

  const handleBrandEnter = () => {
    const chars = brandRef.current?.querySelectorAll(".brand-char");
    if (!chars) return;
    gsap.killTweensOf(chars);
    gsap
      .timeline()
      .to(chars, {
        y: -3,
        color: "#B88A68",
        duration: 0.25,
        stagger: 0.03,
        ease: "power2.out",
      })
      .to(
        chars,
        {
          y: 0,
          duration: 0.35,
          stagger: 0.03,
          ease: "power3.inOut",
        },
        0.16
      );
  };

  const handleBrandLeave = () => {
    const chars = brandRef.current?.querySelectorAll(".brand-char");
    if (!chars) return;
    gsap.killTweensOf(chars);
    gsap.to(chars, {
      y: 0,
      color: "#FAF7F2",
      duration: 0.35,
      stagger: 0.02,
      ease: "power3.out",
    });
  };

  const handleNavItemEnter = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const pill = pillRef.current;
    if (!pill) return;
    gsap.to(pill, {
      x: el.offsetLeft,
      width: el.offsetWidth,
      opacity: 1,
      scale: 1,
      duration: 0.45,
      ease: "power4.out",
      overwrite: "auto",
    });
  };

  const handleNavLeave = () => {
    if (!pillRef.current) return;
    gsap.to(pillRef.current, {
      opacity: 0,
      scale: 0.94,
      duration: 0.3,
      ease: "power3.out",
      overwrite: "auto",
    });
  };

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

  // 2. Bag count pop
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

  const leftWingMask =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0,0 L100,0 C48,0 52,100 0,100 Z' fill='black'/%3E%3C/svg%3E\")";

  const rightWingMask =
    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100' preserveAspectRatio='none'%3E%3Cpath d='M0,0 L100,0 L100,100 C48,100 52,0 0,0 Z' fill='black'/%3E%3C/svg%3E\")";

  return (
    <>
      {/* HEADER: mobile-optimized bar below md, top-anchored S-curve corner tabs on desktop */}
      <header
        ref={headerRef}
        className="fixed top-0 inset-x-0 z-50 pointer-events-none"
      >
        {/* Mobile-only header (< md) */}
        <div className="flex md:hidden items-center justify-between h-14 px-4 bg-[#1E1B18]/88 backdrop-blur-md border-b border-[#FAF7F2]/12 text-[#FAF7F2] pointer-events-auto font-sans">
          <a
            href="#hero"
            onClick={() => setMenuOpen(false)}
            aria-label="Lumina Beauty Lounge home"
            className="serif-heading text-[22px] font-semibold tracking-tight leading-none"
          >
            Lumina
          </a>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsDrawerOpen(true)}
              aria-label={`Open selected treatments (${selectedServices.length})`}
              className="relative inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/15 text-xs font-medium text-[#FAF7F2] active:scale-95 transition-transform cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5 text-[#B88A68]" />
              <span>Vanity</span>
              {selectedServices.length > 0 && (
                <span className="inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B88A68] px-1 text-[10px] font-bold text-[#1E1B18] tabular-nums">
                  {selectedServices.length}
                </span>
              )}
            </button>

            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF7F2]/10 border border-[#FAF7F2]/15 text-[#FAF7F2] active:scale-95 transition-transform cursor-pointer"
            >
              <span className="relative flex flex-col items-center justify-center w-4 h-3.5">
                <span
                  className={`block h-[1.5px] w-4 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "translate-y-[5px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-current rounded-full my-[3.5px] transition-all duration-300 ${
                    menuOpen ? "opacity-0 scale-x-0" : ""
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-4 bg-current rounded-full transition-all duration-300 ${
                    menuOpen ? "-translate-y-[5px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Desktop header (md+): completely unchanged */}
        <div className="hidden md:flex w-full items-start justify-between font-sans text-[13px]">
          {/* Left top-corner tab with full smooth S-curve: Lumina */}
          <a
            ref={brandRef}
            href="#hero"
            onClick={() => setMenuOpen(false)}
            onMouseEnter={handleBrandEnter}
            onMouseLeave={handleBrandLeave}
            aria-label="Lumina Beauty Lounge home"
            className="group pointer-events-auto inline-flex items-stretch text-[#FAF7F2] drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          >
            <span className="relative overflow-hidden inline-flex items-center h-13 sm:h-16 pl-3.5 pr-1 sm:pl-5 sm:pr-1.5 bg-[#1E1B18]/80 backdrop-blur-md border-b border-[#FAF7F2]/15">
              <span className="relative z-10 inline-flex serif-heading text-[21px] sm:text-[25px] font-semibold tracking-tight leading-none">
                {"Lumina".split("").map((char, i) => (
                  <span key={i} className="brand-char inline-block will-change-transform">
                    {char}
                  </span>
                ))}
              </span>
            </span>

            {/* Full smooth S-curve end (inward at top, rounded at bottom) */}
            <span aria-hidden="true" className="relative block w-11 sm:w-14 h-13 sm:h-16 shrink-0">
              <span
                className="absolute inset-0 bg-[#1E1B18]/80 backdrop-blur-md"
                style={{
                  maskImage: leftWingMask,
                  WebkitMaskImage: leftWingMask,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <path
                  d="M 100 0 C 48 0, 52 100, 0 100"
                  fill="none"
                  stroke="rgba(250, 247, 242, 0.15)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </a>

          {/* Right top-corner tab with mirrored full smooth S-curve: links only */}
          <nav
            aria-label="Header navigation"
            className="pointer-events-auto inline-flex items-stretch text-[#FAF7F2] drop-shadow-[0_8px_24px_rgba(0,0,0,0.35)]"
          >
            {/* Mirrored full smooth S-curve end */}
            <span aria-hidden="true" className="relative block w-11 sm:w-14 h-13 sm:h-16 shrink-0">
              <span
                className="absolute inset-0 bg-[#1E1B18]/80 backdrop-blur-md"
                style={{
                  maskImage: rightWingMask,
                  WebkitMaskImage: rightWingMask,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
              <svg
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="absolute inset-0 w-full h-full pointer-events-none"
              >
                <path
                  d="M 0 0 C 52 0, 48 100, 100 100"
                  fill="none"
                  stroke="rgba(250, 247, 242, 0.15)"
                  strokeWidth="1"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>

            <div
              ref={navBoxRef}
              onMouseLeave={handleNavLeave}
              className="relative inline-flex items-center h-13 sm:h-16 pl-0.5 pr-2.5 sm:pl-1 sm:pr-4 gap-0 sm:gap-0.5 bg-[#1E1B18]/80 backdrop-blur-md border-b border-[#FAF7F2]/15"
            >
              {/* Clean gliding pill */}
              <span
                ref={pillRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 h-8 sm:h-9 rounded-full bg-[#FAF7F2]/12 border border-[#FAF7F2]/20 opacity-0 scale-95"
              />

              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                onMouseEnter={handleNavItemEnter}
                className="relative z-10 hidden sm:inline-flex items-center px-3 py-2 rounded-full transition-colors duration-300 hover:text-[#B88A68]"
              >
                Reserve
              </a>

              <button
                onClick={() => setIsDrawerOpen(true)}
                onMouseEnter={handleNavItemEnter}
                aria-label={`Open selected treatments (${selectedServices.length})`}
                className="relative z-10 cursor-pointer inline-flex items-center px-2.5 sm:px-3 py-2 rounded-full transition-colors duration-300 hover:text-[#B88A68]"
              >
                Vanity{" "}
                <span ref={bagCountRef} className="inline-block tabular-nums ml-1">
                  ({selectedServices.length})
                </span>
              </button>

              <button
                onClick={() => setMenuOpen((v) => !v)}
                onMouseEnter={handleNavItemEnter}
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                className="group relative z-10 cursor-pointer inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-full transition-colors duration-300 hover:text-[#B88A68]"
              >
                <span
                  aria-hidden="true"
                  className={`inline-block text-[10px] text-[#B88A68] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:rotate-90 ${
                    menuOpen ? "rotate-180" : ""
                  }`}
                >
                  ✦
                </span>
                <span className="block h-[1.25em] overflow-hidden text-left leading-[1.25em]">
                  <span ref={labelRef} className="flex flex-col">
                    <span>Menu</span>
                    <span>Close</span>
                  </span>
                </span>
              </button>
            </div>
          </nav>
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