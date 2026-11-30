"use client";

import { useState } from "react";
import { X, Calendar, Sparkles, Send } from "lucide-react";
import { BRIDAL_PACKAGES, SALON_INFO } from "@/data/salon";

interface BridalModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPackage?: string;
}

export function BridalModal({
  isOpen,
  onClose,
  initialPackage = BRIDAL_PACKAGES[0]?.name ?? "Classic Bridal Elegance",
}: BridalModalProps) {
  const [selectedTier, setSelectedTier] = useState(initialPackage);
  const [weddingDate, setWeddingDate] = useState("");
  const [attendees, setAttendees] = useState("Bride Only");
  const [notes, setNotes] = useState("");

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi Lumina Beauty Lounge! 🌸 I would like to inquire about a bridal booking:\n\n👰 PACKAGE: ${selectedTier}\n📅 WEDDING DATE: ${weddingDate || "To be decided"}\n👯 PARTY SIZE: ${attendees}\n📝 NOTES: ${notes || "None"}\n\nPlease let me know your availability and consultation steps. Thank you!`;
    const url = `https://wa.me/${SALON_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#1E1B18]/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] w-full max-w-lg rounded-3xl p-8 border border-[#B88A68]/20 shadow-2xl relative font-sans">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-[#1E1B18]/60 hover:text-[#1E1B18] rounded-full cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-[#B88A68] font-bold mb-2">
          <Sparkles className="w-4 h-4" /> Bridal Consultation
        </div>
        <h3 className="serif-heading text-3xl font-medium text-[#1E1B18] mb-6">
          Plan Your Wedding Look
        </h3>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E1B18]/70 mb-1.5">
              Select Bridal Tier
            </label>
            <select
              value={selectedTier}
              onChange={(e) => setSelectedTier(e.target.value)}
              className="w-full bg-[#F1EBE1] border border-[#B88A68]/30 rounded-xl px-4 py-3 text-xs text-[#1E1B18] focus:ring-1 focus:ring-[#B88A68] focus:outline-none"
            >
              {BRIDAL_PACKAGES.map((pkg) => (
                <option key={pkg.id} value={pkg.name}>
                  {pkg.name} ({pkg.price})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E1B18]/70 mb-1.5">
              Wedding Date
            </label>
            <div className="relative">
              <input
                type="date"
                value={weddingDate}
                onChange={(e) => setWeddingDate(e.target.value)}
                className="w-full bg-[#F1EBE1] border border-[#B88A68]/30 rounded-xl px-4 py-3 text-xs text-[#1E1B18] focus:ring-1 focus:ring-[#B88A68] focus:outline-none"
              />
              <Calendar className="w-4 h-4 text-[#B88A68] absolute right-4 top-3.5 pointer-events-none" />
            </div>
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E1B18]/70 mb-1.5">
              Bridal Party Size
            </label>
            <input
              type="text"
              placeholder="e.g. Bride + 3 Bridesmaids"
              value={attendees}
              onChange={(e) => setAttendees(e.target.value)}
              className="w-full bg-[#F1EBE1] border border-[#B88A68]/30 rounded-xl px-4 py-3 text-xs text-[#1E1B18] focus:ring-1 focus:ring-[#B88A68] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-wider font-semibold text-[#1E1B18]/70 mb-1.5">
              Special Requests or Questions
            </label>
            <textarea
              rows={3}
              placeholder="Tell us about your outfit, theme, or trial preferences..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#F1EBE1] border border-[#B88A68]/30 rounded-xl px-4 py-3 text-xs text-[#1E1B18] focus:ring-1 focus:ring-[#B88A68] focus:outline-none resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-2 bg-[#1E1B18] hover:bg-[#B88A68] text-white flex items-center justify-center gap-2 py-3.5 rounded-full text-xs uppercase tracking-wider font-semibold shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer"
          >
            <Send className="w-4 h-4" /> Send Bridal WhatsApp Inquiry
          </button>
        </form>
      </div>
    </div>
  );
}

export default BridalModal;
