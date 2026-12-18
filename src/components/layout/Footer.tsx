import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const PILLARS = [
  { name: "Digital", href: "/services/digital" },
  { name: "Content", href: "/services/content" },
  { name: "Production", href: "/services/production" },
  { name: "Experiences", href: "/services/events" },
];

const NAVIGATION = [
  { name: "All Work", href: "/work" },
  { name: "Photography", href: "/photography" },
  { name: "Pre-Wedding", href: "/pre-wedding" },
  { name: "Production Shoots", href: "/shoots" },
  { name: "Video Edits", href: "/video" },
  { name: "Websites", href: "/websites" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

const SOCIALS = [
  { name: "Instagram", href: "https://instagram.com" },
  { name: "YouTube", href: "https://youtube.com" },
  { name: "LinkedIn", href: "https://linkedin.com" },
];

export default function Footer() {
  return (
    <footer className="bg-[#141519] border-t border-white/10 pt-20 pb-12 text-[#a6aab5] relative">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        {/* Upper Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-md overflow-hidden bg-white/10 border border-white/15 flex items-center justify-center">
                <Image
                  src="/branding/nexora-monogram.webp"
                  alt="Nexora Monogram"
                  width={34}
                  height={34}
                  className="object-contain"
                />
              </div>
              <div className="flex items-baseline gap-2">
                <span className="font-display font-extrabold tracking-[0.22em] text-[#faf8f4] text-base leading-none">
                  NEXORA
                </span>
                <span className="font-mono tracking-[0.28em] text-[10px] text-[#a6aab5] leading-none">
                  STUDIO
                </span>
              </div>
            </div>

            <p className="font-display text-2xl sm:text-3xl font-black tracking-tight text-[#faf8f4] max-w-sm">
              WE MAKE IDEAS VISIBLE<span className="text-[#d95f2b]">.</span>
            </p>

            <p className="text-sm text-[#a6aab5] max-w-sm leading-relaxed">
              Digital experiences, visual stories and real-world experiences built under one studio.
            </p>

            <div className="pt-2">
              <Link
                href="/contact"
                className="editorial-btn-cobalt inline-flex items-center gap-2 px-6 py-3.5 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Pillars Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono tracking-[0.24em] text-[#faf8f4] uppercase">
              Pillars
            </h4>
            <ul className="space-y-2.5 text-sm">
              {PILLARS.map((pillar) => (
                <li key={pillar.name}>
                  <Link
                    href={pillar.href}
                    className="hover:text-[#faf8f4] transition-colors duration-200"
                  >
                    {pillar.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-mono tracking-[0.24em] text-[#faf8f4] uppercase">
              Directory
            </h4>
            <ul className="space-y-2.5 text-sm">
              {NAVIGATION.map((nav) => (
                <li key={nav.name}>
                  <Link
                    href={nav.href}
                    className="hover:text-[#faf8f4] transition-colors duration-200"
                  >
                    {nav.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Socials & Email Column */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-mono tracking-[0.24em] text-[#faf8f4] uppercase">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm">
              {SOCIALS.map((soc) => (
                <li key={soc.name}>
                  <a
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 hover:text-[#faf8f4] transition-colors duration-200"
                  >
                    <span>{soc.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </a>
                </li>
              ))}
            </ul>

            <div className="pt-4 border-t border-white/10 space-y-1">
              <span className="text-xs text-[#a6aab5]/70 font-mono block">DIRECT INQUIRIES</span>
              <a
                href="mailto:hello@nexorastudio.com"
                className="text-sm text-[#faf8f4] hover:text-[#2563eb] transition-colors"
              >
                hello@nexorastudio.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-[#a6aab5]/70">
          <p>© 2026 NEXORA STUDIO. ALL RIGHTS RESERVED.</p>
          <span>DIGITAL • CONTENT • PRODUCTION • EXPERIENCES</span>
        </div>
      </div>
    </footer>
  );
}
