"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useBooking } from "@/context/BookingContext";
import { CATEGORIES, SERVICES, BRIDAL_PACKAGES, TESTIMONIALS, SALON_INFO } from "@/data/salon";
import { getBridalInquiryLink } from "@/lib/whatsapp";
import { Calendar, MessageSquare, Plus, Check, Clock, Phone, MapPin, Sparkles, Star } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import BookingDrawer from "@/components/booking/BookingDrawer";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const { toggleService, selectedServices } = useBooking();
  const [activeCategory, setActiveCategory] = useState("Hair & Color");
  
  // Animation Refs
  const heroRef = useRef(null);
  const infoRef = useRef(null);
  const servicesRef = useRef(null);
  const bridalRef = useRef(null);
  const testRef = useRef(null);

  useEffect(() => {
    // Reveal animation
    const reveals = document.querySelectorAll(".reveal");
    reveals.forEach((el) => {
      gsap.fromTo(el,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none"
          }
        }
      );
    });

    // Parallax hero background
    gsap.to(".hero-bg", {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    // Brand stagger
    gsap.from(".badge-reveal", {
      scale: 0.9,
      opacity: 0,
      duration: 1,
      ease: "elastic.out(1, 0.75)",
      stagger: 0.1,
      scrollTrigger: {
        trigger: infoRef.current,
        start: "top 80%",
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      <Navbar />
      
      {/* 1. HERO SECTION */}
      <section ref={heroRef} id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden py-24">
        {/* Parallax Image Overlay */}
        <div 
          className="hero-bg absolute inset-0 -z-10 bg-cover bg-center transition-transform" 
          style={{ backgroundImage: `url('/images/hero/lounge-hero.webp')` }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#FAF7F2] via-[#FAF7F2]/75 to-[#1E1B18]/40 -z-10" />

        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 pt-12 relative">
          <div className="inline-flex items-center gap-2 border border-[#B88A68] px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest text-[#B88A68] font-bold bg-[#FAF7F2]/90 shadow-md">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> Ladies-Only Sanctuary
          </div>
          
          <h1 className="serif-heading text-5xl md:text-8xl text-glow leading-[1.1] font-medium tracking-tight text-[#1E1B18]">
            Lumina <br /> <span className="italic font-light text-[#B88A68]">Beauty Lounge</span>
          </h1>

          <p className="sans-body text-sm md:text-lg max-w-xl mx-auto leading-relaxed text-[#1E1B18]/80 tracking-wide font-light">
            An oasis of signature hair artistry, indulgent skin therapies, and timeless bridal couture curated for the modern woman.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center font-sans">
            <a 
              href="#services" 
              className="w-full sm:w-auto bg-[#1E1B18] text-white px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-[#B88A68] transition-all duration-300 shadow-xl"
            >
              Examine Treatments
            </a>
            <a 
              href="#bridal" 
              className="w-full sm:w-auto bg-transparent border border-[#B88A68] text-[#1E1B18] px-8 py-4 rounded-full text-xs font-semibold uppercase tracking-widest hover:bg-[#B88A68] hover:text-white transition-all duration-300"
            >
              bridal couture
            </a>
          </div>
        </div>
      </section>

      {/* 2. THE LOUNGE SPECIFICS */}
      <section ref={infoRef} id="about" className="py-24 bg-[#FAF7F2] border-t border-[#B88A68]/15">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-16 items-center">
          <div className="reveal space-y-6">
            <span className="block text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">Who We Are</span>
            <h2 className="serif-heading text-4xl md:text-5xl font-medium text-[#1E1B18]">Where pampering is elevate to high art</h2>
            <p className="sans-body text-sm text-[#1E1B18]/70 leading-relaxed font-light">
              Nestled gracefully on Elegance Lane, Lumina is Sri Lanka&apos;s sanctuary of exquisite beauty. We balance organic, premium therapeutics with globally recognized mastery in coloring, draping, and aesthetics. Step away from everyday hustle into our meticulously detailed, luxury retreat.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <span className="badge-reveal bg-[#F1EBE1] border border-[#B88A68]/20 px-4 py-2 rounded-full text-xs font-medium text-[#B88A68]">✨ Luxury Bridal Suite</span>
              <span className="badge-reveal bg-[#F1EBE1] border border-[#B88A68]/20 px-4 py-2 rounded-full text-xs font-medium text-[#B88A68]">🧖‍♀️ Exclusive Comfort</span>
              <span className="badge-reveal bg-[#F1EBE1] border border-[#B88A68]/20 px-4 py-2 rounded-full text-xs font-medium text-[#B88A68]">💆‍♀️ High-end Brands</span>
            </div>
          </div>
          <div className="reveal grid grid-cols-2 gap-4">
            <div className="rounded-2xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500 h-64 md:h-80 bg-slate-300 relative">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/services/hair-balayage.webp')" }} />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg transform -rotate-3 hover:rotate-0 transition-transform duration-500 mt-8 h-64 md:h-80 bg-slate-400 relative">
              <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/images/services/facial-glow.webp')" }} />
            </div>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE SERVICE MENU */}
      <section ref={servicesRef} id="services" className="py-24 bg-[#F1EBE1]/40 border-y border-[#B88A68]/15">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">Explore Our Menu</span>
            <h2 className="serif-heading text-4xl md:text-5xl font-medium">Salon Services</h2>
            <p className="sans-body text-xs text-[#1E1B18]/60 font-light">Select personalized treatments to dynamically request an optimized time slot via WhatsApp.</p>
          </div>

          {/* Category tabs */}
          <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 border ${
                  activeCategory === cat
                    ? "bg-[#1E1B18] text-[#FAF7F2] border-[#1E1B18] shadow-md"
                    : "bg-[#FAF7F2] text-[#1E1B18] border-[#B88A68]/20 hover:border-[#1E1B18]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Service grid */}
          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {SERVICES.filter((s) => s.category === activeCategory).map((service) => {
              const isSelected = selectedServices.some((s) => s.id === service.id);
              return (
                <div 
                  key={service.id} 
                  className={`bg-[#FAF7F2] p-6 rounded-2xl border transition-all duration-300 flex justify-between items-start ${
                    isSelected ? "border-[#B88A68] bg-[#FFFDF9] shadow-md scale-[1.01]" : "border-[#B88A68]/10 hover:border-[#B88A68]/45"
                  }`}
                >
                  <div className="space-y-2 flex-1 pr-4">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-[#1E1B18] text-base">{service.name}</h3>
                      <span className="inline-flex items-center gap-1 text-[10px] text-[#B88A68] bg-[#F1EBE1] px-2 py-0.5 rounded-full font-sans">
                        <Clock className="w-3 h-3" /> {service.duration}
                      </span>
                    </div>
                    <p className="text-xs text-[#1E1B18]/70 leading-relaxed font-light">{service.description}</p>
                    <span className="block serif-heading font-bold text-lg text-[#B88A68] pt-2">{service.price}</span>
                  </div>
                  <button
                    onClick={() => toggleService(service)}
                    className={`p-3 rounded-full transition-all duration-300 border ${
                      isSelected 
                        ? "bg-[#B88A68] border-[#B88A68] text-[#FAF7F2] rotate-45"
                        : "bg-[#FAF7F2] border-[#B88A68]/30 text-[#1E1B18] hover:bg-[#1E1B18] hover:text-[#FAF7F2]"
                    }`}
                  >
                    {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. LUXURY BRIDAL */}
      <section ref={bridalRef} id="bridal" className="py-24 bg-[#FAF7F2] relative overflow-hidden">
        <div className="absolute inset-0 bg-[#FAF7F2] -z-20" />
        <div 
          className="absolute right-0 top-0 w-full md:w-1/2 h-full bg-cover bg-center -z-10 opacity-15 md:opacity-100 md:border-l border-[#B88A68]/15"
          style={{ backgroundImage: "url('/images/services/bridal-dressing.webp')" }}
        />
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12">
          <div className="space-y-8 max-w-xl">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">The Crown Jewel</span>
              <h2 className="serif-heading text-4xl md:text-6xl font-medium leading-[1.1]">Bridal <br /> <span className="italic text-[#B88A68]">Tiers</span></h2>
              <p className="sans-body text-xs text-[#1E1B18]/70 font-light">Dedicated to preserving your luminous glow throughout the momentous day.</p>
            </div>

            <div className="space-y-6">
              {BRIDAL_PACKAGES.map((pkg) => (
                <div key={pkg.id} className="bg-[#F1EBE1]/70 backdrop-blur-md p-6 rounded-2xl border border-[#B88A68]/20 space-y-4 hover:border-[#B88A68]/50 transition-colors">
                  <div className="flex justify-between items-start border-b border-[#B88A68]/15 pb-4">
                    <div>
                      <h3 className="serif-heading text-xl font-semibold">{pkg.name}</h3>
                      <span className="serif-heading font-bold text-lg text-[#B88A68]">{pkg.price}</span>
                    </div>
                  </div>
                  <ul className="space-y-2 text-xs font-light text-[#1E1B18]/85">
                    {pkg.includes.map((inc, i) => (
                      <li key={i} className="flex gap-2.5 items-start">
                        <Check className="w-3.5 h-3.5 text-[#B88A68] mt-0.5" />
                        <span>{inc}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={getBridalInquiryLink(pkg.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full bg-[#1E1B18] text-white py-3 px-4 rounded-xl text-center text-xs font-semibold tracking-wide uppercase inline-flex justify-center items-center gap-2 hover:bg-[#B88A68] transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" /> bridal inquiry
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. WORD OF MOUTH & TESTIMONIALS */}
      <section ref={testRef} id="testimonials" className="py-24 bg-[#F1EBE1]/40 border-y border-[#B88A68]/15">
        <div className="max-w-6xl mx-auto px-6 md:px-12 text-center">
          <div className="max-w-xl mx-auto space-y-3 mb-16">
            <span className="text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">LUMINA EXPERIENCES</span>
            <h2 className="serif-heading text-4xl font-medium">Beautiful Words</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#B88A68]/10 text-left space-y-4 shadow-sm">
                <div className="flex items-center gap-1.5">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-amber-500 fill-amber-500" />
                  ))}
                </div>
                <p className="serif-heading italic text-[#1E1B18]/80 text-lg leading-relaxed font-light">&ldquo;{t.text}&rdquo;</p>
                <div>
                  <h4 className="font-semibold text-sm">{t.name}</h4>
                  <span className="text-[11px] text-[#B88A68]">{t.role}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. LOCATION & CONTACT */}
      <section id="location" className="py-24 bg-[#FAF7F2]">
        <div className="max-w-6xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div className="space-y-3">
              <span className="text-[11px] uppercase tracking-widest font-bold text-[#B88A68]">Plan Your Trip</span>
              <h2 className="serif-heading text-4xl font-medium">We await you</h2>
            </div>

            <div className="space-y-6 font-sans text-sm">
              <div className="flex gap-4 items-start">
                <MapPin className="w-5 h-5 text-[#B88A68] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">The Lounge Location</h4>
                  <p className="text-xs text-[#1E1B18]/70 mt-1">{SALON_INFO.address}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Calendar className="w-5 h-5 text-[#B88A68] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Lounge Hours</h4>
                  <p className="text-xs text-[#1E1B18]/70 mt-1">{SALON_INFO.hours}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <Phone className="w-5 h-5 text-[#B88A68] mt-0.5 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold">Interactive Bookings</h4>
                  <p className="text-xs text-[#1E1B18]/70 mt-1">{SALON_INFO.phone}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-96 bg-[#F1EBE1] rounded-2xl overflow-hidden border border-[#B88A68]/15 shadow-inner relative">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15843.4358897216!2d79.85623048590088!3d6.9270786000000035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593d6537eb69%3A0x6b2b73a388b394!2sColombo%2003%2C%20Colombo!5e0!3m2!1sen!2slk!4v1700000000000" 
              className="w-full h-full border-0 grayscale opacity-90 filter" 
              allowFullScreen 
              loading="lazy" 
              title="Interactive Map"
            />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#1E1B18] text-[#FAF7F2]/90 py-12 border-t border-[#B88A68]/10 font-sans">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-center md:text-left">
          <div className="space-y-2">
            <h3 className="serif-heading text-lg font-bold tracking-wide text-white">LUMINA</h3>
            <p className="text-stone-400 font-light">Artistry and pampering. Only for women.</p>
          </div>
          <p className="text-stone-400 font-light">© 2026 Lumina Beauty Lounge. All Rights Reserved.</p>
          <a href={`https://instagram.com`} className="hover:text-[#B88A68] transition-colors font-medium">Instagram: {SALON_INFO.ig}</a>
        </div>
      </footer>

      <BookingDrawer />
    </>
  );
}