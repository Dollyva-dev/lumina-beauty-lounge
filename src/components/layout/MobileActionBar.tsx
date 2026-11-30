"use client";

import { Phone, MessageCircle, ShoppingBag } from "lucide-react";
import { useBooking } from "@/context/BookingContext";
import { SALON_INFO } from "@/data/salon";

export function MobileActionBar() {
  const { selectedServices, setIsDrawerOpen } = useBooking();

  return (
    <aside
      aria-label="Mobile quick actions"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-t border-[#B88A68]/20 px-4 py-3 flex items-center justify-between gap-3 shadow-[0_-4px_20px_rgba(0,0,0,0.08)]"
    >
      <a
        href={`tel:${SALON_INFO.phone}`}
        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#B88A68]/30 text-xs font-semibold text-[#1E1B18] bg-[#F1EBE1]/60 active:scale-95 transition-transform"
      >
        <Phone className="w-3.5 h-3.5 text-[#B88A68]" />
        <span>Call</span>
      </a>

      <a
        href={`https://wa.me/${SALON_INFO.whatsapp}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full border border-[#B88A68]/30 text-xs font-semibold text-[#1E1B18] bg-[#F1EBE1]/60 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-3.5 h-3.5 text-[#B88A68]" />
        <span>WhatsApp</span>
      </a>

      <button
        onClick={() => setIsDrawerOpen(true)}
        className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#1E1B18] text-[#FAF7F2] text-xs font-semibold active:scale-95 transition-transform relative cursor-pointer"
      >
        <ShoppingBag className="w-3.5 h-3.5 text-[#B88A68]" />
        <span>Book</span>
        {selectedServices.length > 0 && (
          <span className="ml-1 bg-[#B88A68] text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
            {selectedServices.length}
          </span>
        )}
      </button>
    </aside>
  );
}

export default MobileActionBar;
