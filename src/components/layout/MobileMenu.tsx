"use client";

import { X } from "lucide-react";
import { SALON_INFO } from "@/data/salon";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <div className="md:hidden fixed inset-0 z-50 bg-[#FAF7F2] flex flex-col justify-between p-8 font-sans transition-all">
      <div className="flex justify-between items-center border-b border-[#B88A68]/20 pb-6">
        <div className="serif-heading font-semibold text-xl tracking-wide">
          LUMINA <span className="text-[#B88A68]">✦</span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-[#1E1B18] hover:text-[#B88A68]"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      <nav className="flex flex-col gap-6 text-2xl serif-heading">
        <a href="#hero" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Home
        </a>
        <a href="#about" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          The Lounge
        </a>
        <a href="#services" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Service Menu
        </a>
        <a href="#bridal" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Bridal Tiers
        </a>
        <a href="#gallery" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Lookbook
        </a>
        <a href="#testimonials" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Words
        </a>
        <a href="#location" onClick={onClose} className="hover:text-[#B88A68] transition-colors">
          Contact
        </a>
      </nav>

      <div className="pt-6 border-t border-[#B88A68]/20 text-xs text-[#1E1B18]/70 space-y-2">
        <p className="font-semibold text-[#1E1B18]">{SALON_INFO.hours}</p>
        <p>{SALON_INFO.address}</p>
        <p>{SALON_INFO.phone}</p>
      </div>
    </div>
  );
}

export default MobileMenu;
