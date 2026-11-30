"use client";

import { useBooking } from "@/context/BookingContext";
import { useState } from "react";
import { X, Calendar, Clock, Trash2, Send } from "lucide-react";
import { getWhatsAppBookingLink } from "@/lib/whatsapp";
import confetti from "canvas-confetti";

export default function BookingDrawer() {
  const { selectedServices, toggleService, clearBooking, isDrawerOpen, setIsDrawerOpen } = useBooking();
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  if (!isDrawerOpen) return null;

  const totalCost = selectedServices.reduce((acc, curr) => {
    const val = parseInt(curr.price.replace(/[^\d]/g, ""), 10);
    return acc + (isNaN(val) ? 0 : val);
  }, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedServices.length === 0 || !date || !time) return;

    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.8 },
      colors: ["#B88A68", "#FAF7F2", "#1E1B18"],
    });

    const link = getWhatsAppBookingLink(selectedServices, date, time);
    window.open(link, "_blank");
    clearBooking();
    setIsDrawerOpen(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div className="absolute inset-0 bg-[#1E1B18]/45 backdrop-blur-sm transition-opacity" onClick={() => setIsDrawerOpen(false)} />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <div className="w-screen max-w-md bg-[#FAF7F2] shadow-2xl flex flex-col h-full border-l border-[#B88A68]/15">
          <div className="px-6 py-5 border-b border-[#B88A68]/10 flex justify-between items-center bg-[#F1EBE1]">
            <h2 className="serif-heading text-xl font-medium tracking-wide">Selected Services</h2>
            <button onClick={() => setIsDrawerOpen(false)} className="p-2 hover:bg-[#1E1B18]/5 rounded-full"><X className="w-5 h-5" /></button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
            {selectedServices.length === 0 ? (
              <div className="h-4/5 flex flex-col items-center justify-center text-center space-y-3">
                <p className="serif-heading text-lg text-[#1E1B18]/70">No services added yet</p>
                <p className="text-xs text-[#B88A68] max-w-xs leading-relaxed">
                  Browse our interactive treatments and tap the add button to plan your booking.
                </p>
                <button 
                  onClick={() => setIsDrawerOpen(false)} 
                  className="mt-2 text-xs font-semibold tracking-wider uppercase border-b border-[#B88A68] pb-1 text-[#B88A68] hover:text-[#1E1B18] transition-colors"
                >
                  view treatments
                </button>
              </div>
            ) : (
              selectedServices.map((service) => (
                <div key={service.id} className="flex justify-between items-start border-b border-[#B88A68]/5 pb-4">
                  <div>
                    <h4 className="font-medium text-sm text-[#1E1B18]">{service.name}</h4>
                    <p className="text-[11px] text-[#B88A68]/80 mt-0.5">{service.duration} • {service.category}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-semibold text-sm">{service.price}</span>
                    <button onClick={() => toggleService(service)} className="text-[#1E1B18]/50 hover:text-red-500 transition-colors">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {selectedServices.length > 0 && (
            <div className="p-6 bg-[#F1EBE1] border-t border-[#B88A68]/15 space-y-4">
              <div className="flex justify-between items-center text-sm">
                <span className="font-medium tracking-wide text-xs uppercase">Est. Base Total</span>
                <span className="serif-heading text-lg font-bold text-[#B88A68]">Rs. {totalCost.toLocaleString()}</span>
              </div>

              <form onSubmit={handleSubmit} className="space-y-3 pt-2">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-semibold text-[#1E1B18]/70 mb-1">Appointment Date</label>
                  <div className="relative">
                    <input 
                      type="date" 
                      required 
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#B88A68]/30 rounded-lg px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#B88A68] focus:outline-none" 
                    />
                    <Calendar className="absolute right-3 top-3 w-4 h-4 text-[#B88A68]/70 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest font-semibold text-[#1E1B18]/70 mb-1">Appointment Time</label>
                  <div className="relative">
                    <input 
                      type="time" 
                      required 
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#B88A68]/30 rounded-lg px-4 py-2.5 text-xs focus:ring-1 focus:ring-[#B88A68] focus:outline-none" 
                    />
                    <Clock className="absolute right-3 top-3 w-4 h-4 text-[#B88A68]/70 pointer-events-none" />
                  </div>
                </div>

                <button 
                  type="submit" 
                  className="w-full mt-4 bg-[#1E1B18] hover:bg-[#B88A68] text-white flex items-center justify-center gap-2 py-3 rounded-full text-xs uppercase tracking-wider font-semibold shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Book via WhatsApp
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}