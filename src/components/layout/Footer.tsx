import { SALON_INFO } from "@/data/salon";

const underline =
  "relative after:absolute after:left-0 after:-bottom-1 after:h-px after:w-full after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100";

export function Footer() {
  const instagramHandle = String(SALON_INFO.ig).replace("@", "");

  return (
    <footer className="bg-[#1E1B18] text-[#FAF7F2] overflow-hidden font-sans">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-10 pt-16 flex flex-col md:flex-row justify-between gap-6 text-sm text-[#FAF7F2]/60">
        <p>Artistry and pampering. Only for women.</p>
        <div className="flex flex-wrap items-center gap-6">
          <a
            href={`https://instagram.com/${instagramHandle}`}
            target="_blank"
            rel="noopener noreferrer"
            className={`self-start text-[#FAF7F2] hover:text-[#B88A68] transition-colors ${underline}`}
          >
            Instagram {SALON_INFO.ig}
          </a>
          <a
            href={`tel:${SALON_INFO.phone}`}
            className={`self-start text-[#FAF7F2] hover:text-[#B88A68] transition-colors ${underline}`}
          >
            {SALON_INFO.phone}
          </a>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="serif-heading select-none text-center text-[clamp(6rem,31vw,30rem)] leading-[0.72] tracking-[-0.04em] text-[#FAF7F2]/[0.08] mt-10 translate-y-[0.08em]"
      >
        Lumina
      </p>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF7F2]/40 border-t border-[#FAF7F2]/10">
        <p>© 2026 Lumina Beauty Lounge. All rights reserved.</p>
        <div className="flex items-center gap-6">
          <a href="#hero" className="hover:text-[#FAF7F2] transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
