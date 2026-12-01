import { Service, BridalPackage, Testimonial } from "../types/salon";

export const SALON_INFO = {
  name: "Lumina Beauty Lounge",
  phone: "+94771234567", // Replace with your real WhatsApp & phone
  whatsapp: "94771234567",
  address: "123 Elegance Lane, Colombo, Sri Lanka",
  hours: "Tuesday - Sunday: 9:00 AM - 7:00 PM (Closed Mondays)",
  ig: "@luminabeautylounge",
};

export const CATEGORIES = [
  "Hair & Color",
  "Facials & Skin",
  "Nails & Lashes"
];

export const SERVICES: Service[] = [
  // Hair & Color
  { id: "h1", name: "Balayage & Hair Contour", duration: "180 mins", price: "Rs. 24,000", category: "Hair & Color", description: "Seamless, hand-painted balayage custom-tailored to your hair type." },
  { id: "h2", name: "Keratin Smooth Treatment", duration: "150 mins", price: "Rs. 18,500", category: "Hair & Color", description: "Anti-frizz hair straightening & protein repair treatment." },
  { id: "h3", name: "Designer Haircut & Styling", duration: "60 mins", price: "Rs. 6,500", category: "Hair & Color", description: "Transformative haircut with signature blow-dry finish." },
  
  // Facials & Skin
  { id: "s1", name: "Golden Glow Luxury Facial", duration: "75 mins", price: "Rs. 9,500", category: "Facials & Skin", description: "Anti-aging facial with deep exfoliation & hydration." },
  { id: "s2", name: "Oxy-Infusion Therapy", duration: "60 mins", price: "Rs. 11,000", category: "Facials & Skin", description: "A high-concentration oxygen treatment to rejuvenate tired skin." },
  
  // Nails & Lashes
  { id: "n1", name: "Luxury Gel Pedicure & Manicure", duration: "90 mins", price: "Rs. 7,000", category: "Nails & Lashes", description: "Classic nail therapy featuring premium gel finishes & massage." },
  { id: "n2", name: "Voluminous Lash Extension", duration: "120 mins", price: "Rs. 8,500", category: "Nails & Lashes", description: "Custom hybrid lashes for an effortless everyday gaze." },
];

export const BRIDAL_PACKAGES: BridalPackage[] = [
  {
    id: "bp1",
    name: "Classic Bridal Elegance",
    price: "Rs. 75,000",
    includes: [
      "Traditional or Modern Wedding Day Glam",
      "Saree, Dress, or Lehenga Draping",
      "Exquisite Hair Styling & Floral Placement",
      "Detailed Bridal Trials & Consultation",
      "Complimentary Guest Hair/Touch-up"
    ]
  },
  {
    id: "bp2",
    name: "Couture Bridal Luxury",
    price: "Rs. 110,000",
    includes: [
      "Everything in Classic Bridal Package",
      "Pre-Wedding Day Signature Facial",
      "Hands & Feet Glow Pedicure/Manicure",
      "Touch-up Grooming Support throughout the Day",
      "Exquisite Veil & Ornate Jewellery Assist"
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  { id: "1", name: "Anjali S.", role: "Bride", text: "The team made my wedding day incredible. The makeup looked luminous all night, and the bridal dressing suite was beautiful.", rating: 5 },
  { id: "2", name: "Nisha R.", role: "Regular Client", text: "Best balayage in the city! Staff is so polite, and the place has the most relaxing atmosphere. Worth every Rupee.", rating: 5 },
  { id: "3", name: "Dilini P.", role: "Kandyan Bride", text: "My Kandyan draping and floral hair stayed flawless from the Poruwa ceremony right through the evening. The calmest bridal team in Colombo.", rating: 5 },
  { id: "4", name: "Shenali W.", role: "Skin Therapy Client", text: "The Golden Glow facial left my skin visibly brighter for weeks with zero redness. It genuinely feels like stepping into a private sanctuary.", rating: 5 },
  { id: "5", name: "Kavindya M.", role: "Hair Care Client", text: "I struggled with Colombo humidity for years until my keratin treatment here. My hair feels weightless, silky, and effortless every morning.", rating: 5 },
  { id: "6", name: "Tharushi D.", role: "Nails & Lashes Client", text: "The hybrid lash extensions look completely natural and my gel manicure lasted over three weeks without a single chip. Spotless and serene.", rating: 5 },
];