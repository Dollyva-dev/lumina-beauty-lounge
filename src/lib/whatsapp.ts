import { Service } from "../types/salon";
import { SALON_INFO } from "../data/salon";

export function getWhatsAppBookingLink(services: Service[], date: string, time: string): string {
  const serviceList = services.map((s, idx) => `${idx + 1}. ${s.name} (${s.price})`).join("\n");
  const text = `Hi Lumina Beauty Lounge! 💖 I'd like to book an appointment:\n\n✨ SERVICES:\n${serviceList}\n\n📅 PREFERRED DATE: ${date}\n⏰ PREFERRED TIME: ${time}\n\nPlease confirm availability! Thank you.`;
  return `https://wa.me/${SALON_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function getBridalInquiryLink(packageName: string): string {
  const text = `Hi Lumina Beauty Lounge! 🌸 I would love to inquire about your "${packageName}" Bridal Package. Please send over date availability and booking details.`;
  return `https://wa.me/${SALON_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
}