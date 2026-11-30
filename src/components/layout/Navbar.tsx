"use client";

import { useState, useEffect } from "react";
import { useBooking } from "@/context/BookingContext";
import { ShoppingBag, Menu, X, Sparkles } from "lucide-react";
import { SALON_INFO } from "@/data/salon";

export default function Navbar() {
  const { selectedServices, setIsDrawerOpen } = useBooking();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
      isScrolled ? "bg-[#FAF7F2]/90 backdrop-blur-md py-4 border-b border-[#B88A68]/10" : "bg-transparent py-6"
    }`}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Brand */}
        <a href="#hero" className="group">
          <div className="serif-heading font-semibold text-xl md:text-2xl tracking-wide flex items-center gap-2">
            LUMINA
            <span className="text-[#B88A68] text-sm group-hover:rotate-12 transition-transform duration-300">✦</span>
            <span className="text-xs uppercase tracking-widest hidden md:inline font-sans font-light text-[#B88A68]/80">Beauty Lounge</span>
          </div>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8 font-sans text-xs uppercase tracking-wider font-medium">
          <a href="#about" className="hover:text-[#B88A68] transition-colors">Lounge</a>
          <a href="#services" className="hover:text-[#B88A68] transition-colors">Menu</a>
          <a href="#bridal" className="hover:text-[#B88A68] transition-colors">Bridal</a>
          <a href="#testimonials" className="hover:text-[#B88A68] transition-colors">Words</a>
          <a href="#location" className="hover:text-[#B88A68] transition-colors">Contact</a>
        </div>

        {/* Dynamic Cart & CTA */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsDrawerOpen(true)}
            className="relative p-2 text-[#1E1B18] hover:text-[#B88A68] transition-colors flex items-center gap-1 group"
          >
            <ShoppingBag className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {selectedServices.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#B88A68] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                {selectedServices.length}
              </span>
            )}
          </button>

          <a 
            href="#services"
            className="hidden sm:inline-flex items-center gap-2 border border-[#B88A68] px-5 py-2.5 rounded-full text-xs uppercase tracking-wider font-medium text-[#1E1B18] hover:bg-[#B88A68] hover:text-[#FAF7F2] transition-all duration-300"
          >
            <Sparkles className="w-3.5 h-3.5" /> Book Treatment
          </a>

          <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#FAF7F2] border-b border-[#B88A68]/10 py-6 px-6 flex flex-col gap-4 font-sans text-sm tracking-wider uppercase font-medium shadow-xl">
          <a href="#about" onClick={() => setMobileOpen(false)}>Lounge</a>
          <a href="#services" onClick={() => setMobileOpen(false)}>Menu</a>
          <a href="#bridal" onClick={() => setMobileOpen(false)}>Bridal</a>
          <a href="#testimonials" onClick={() => setMobileOpen(false)}>Words</a>
          <a href="#location" onClick={() => setMobileOpen(false)}>Contact</a>
          <div className="text-xs text-[#B88A68]/80 normal-case pt-4 border-t border-[#B88A68]/10">
            {SALON_INFO.hours}
          </div>
        </div>
      )}
    </nav>
  );
}