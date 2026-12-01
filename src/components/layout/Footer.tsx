import { SALON_INFO } from "@/data/salon";

const underline =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

export function Footer() {
  const instagramHandle = String(SALON_INFO.ig).replace("@", "");

  const socialIconClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF7F2]/20 text-[#FAF7F2]/80 hover:border-[#B88A68] hover:bg-[#B88A68] hover:text-[#1E1B18] transition-all duration-300";

  return (
    <footer className="bg-[#1E1B18] text-[#FAF7F2] overflow-hidden font-sans">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 pt-16 flex flex-col md:flex-row md:items-center justify-between gap-6 text-sm text-[#FAF7F2]/60">
        <p>Artistry and pampering. Only for women.</p>

        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`tel:${SALON_INFO.phone}`}
            className={`text-[#FAF7F2] hover:text-[#B88A68] transition-colors ${underline}`}
          >
            {SALON_INFO.phone}
          </a>

          <div className="flex items-center gap-2.5" aria-label="Social media">
            {/* Instagram */}
            <a
              href={`https://instagram.com/${instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={socialIconClass}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href={`https://facebook.com/${instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className={socialIconClass}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href={`https://tiktok.com/@${instagramHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className={socialIconClass}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </a>

            {/* WhatsApp */}
            <a
              href={`https://wa.me/${SALON_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className={socialIconClass}
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
                <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      <div className="w-full flex justify-center overflow-hidden">
        <p
          aria-hidden="true"
          className="serif-heading select-none text-center text-[clamp(6rem,29vw,30rem)] leading-[0.76] tracking-[-0.035em] font-bold text-[#FAF7F2]/[0.08] mt-10 translate-y-[0.08em] whitespace-nowrap"
        >
          Lumina
        </p>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 py-6 flex flex-col sm:grid sm:grid-cols-3 items-center gap-4 text-xs text-[#FAF7F2]/40 border-t border-[#FAF7F2]/10">
        <p className="sm:justify-self-start text-center sm:text-left">
          © 2026 Lumina Beauty Lounge. All rights reserved.
        </p>

        <p className="sm:justify-self-center text-center">
          Powered by{" "}
          <a
            href="https://www.dollyva.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`text-[#FAF7F2]/75 hover:text-[#B88A68] transition-colors ${underline}`}
          >
            Dollyva
          </a>
        </p>

        <div className="sm:justify-self-end flex items-center gap-6">
          <a href="#hero" className="hover:text-[#FAF7F2] transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
