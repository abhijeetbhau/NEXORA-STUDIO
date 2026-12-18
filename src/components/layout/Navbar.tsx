"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "WORK", href: "/work" },
  { name: "PHOTOGRAPHY", href: "/photography" },
  { name: "VIDEO", href: "/video" },
  { name: "WEBSITES", href: "/websites" },
  { name: "SERVICES", href: "/services" },
  { name: "CONTACT", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const hasDarkTop =
    pathname === "/" ||
    pathname === "/contact" ||
    pathname === "/photography" ||
    pathname === "/pre-wedding" ||
    pathname === "/shoots" ||
    pathname === "/video" ||
    (pathname?.startsWith("/work/") ?? false);

  const isDarkTransparent = hasDarkTop && !scrolled;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isDarkTransparent
            ? "py-5 bg-gradient-to-b from-[#141519]/75 via-[#141519]/30 to-transparent border-b border-transparent text-[#faf8f4]"
            : "py-3.5 bg-[#faf8f4]/92 backdrop-blur-md border-b border-[#141519]/10 text-[#141519] shadow-[0_8px_30px_-20px_rgba(20,21,25,0.2)]"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 flex items-center justify-between">
          {/* Clean Logo Presentation */}
          <Link
            href="/"
            className="group flex items-center gap-3 focus:outline-none"
            aria-label="Nexora Studio Home"
          >
            <div
              className={`relative w-8 h-8 rounded-md overflow-hidden flex items-center justify-center transition-colors duration-300 ${
                isDarkTransparent
                  ? "bg-white/10 border border-white/20"
                  : "bg-[#141519] border border-[#141519]"
              }`}
            >
              <Image
                src="/branding/nexora-monogram.webp"
                alt="Nexora"
                width={30}
                height={30}
                className="object-contain transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <div className="flex items-baseline gap-2">
              <span className="font-display font-extrabold tracking-[0.22em] text-sm sm:text-base leading-none">
                NEXORA
              </span>
              <span
                className={`font-mono tracking-[0.28em] text-[10px] leading-none ${
                  isDarkTransparent ? "text-[#faf8f4]/70" : "text-[#555863]"
                }`}
              >
                STUDIO
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 lg:gap-9">
            {NAV_LINKS.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href !== "/" && pathname.startsWith(link.href));
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`group text-[11px] font-mono font-semibold tracking-[0.18em] transition-colors duration-200 relative py-1.5 ${
                    isDarkTransparent
                      ? isActive
                        ? "text-white"
                        : "text-[#faf8f4]/75 hover:text-white"
                      : isActive
                        ? "text-[#1d4ed8]"
                        : "text-[#555863] hover:text-[#141519]"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] ${
                        isDarkTransparent ? "bg-[#faf8f4]" : "bg-[#1d4ed8]"
                      }`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : (
                    <span
                      className={`absolute bottom-0 left-0 right-0 h-[1.5px] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-300 ${
                        isDarkTransparent ? "bg-[#faf8f4]/70" : "bg-[#141519]/50"
                      }`}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[11px] font-mono font-bold tracking-[0.16em] uppercase transition-all duration-300 ${
                isDarkTransparent
                  ? "bg-[#faf8f4] text-[#141519] hover:bg-white"
                  : "bg-[#1d4ed8] text-white hover:bg-[#1e40af]"
              }`}
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors focus:outline-none ${
              isDarkTransparent
                ? "text-[#faf8f4] hover:bg-white/10"
                : "text-[#141519] hover:bg-black/5"
            }`}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Fullscreen Editorial Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#faf8f4] text-[#141519] flex flex-col justify-between p-8 pt-28 md:hidden overflow-y-auto"
          >
            {/* Nav links */}
            <div className="flex flex-col space-y-4 mt-4">
              <span className="text-[11px] font-mono tracking-[0.28em] text-[#555863] uppercase pb-2 border-b border-[#141519]/10">
                {"// Studio Directory"}
              </span>
              {NAV_LINKS.map((link, idx) => {
                const isActive =
                  pathname === link.href ||
                  (link.href !== "/" && pathname.startsWith(link.href));
                return (
                  <motion.div
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * (idx + 1), duration: 0.3 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`font-display text-3xl font-black tracking-tight transition-colors flex items-center justify-between py-1.5 border-b border-[#141519]/[0.06] ${
                        isActive
                          ? "text-[#1d4ed8]"
                          : "text-[#141519] hover:text-[#1d4ed8]"
                      }`}
                    >
                      <span>{link.name}</span>
                      <span className="text-xs font-mono text-[#d95f2b]">
                        0{idx + 1}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            {/* Mobile Footer CTAs */}
            <div className="space-y-6 pt-8">
              <Link
                href="/contact"
                onClick={() => setMobileMenuOpen(false)}
                className="editorial-btn-cobalt w-full flex items-center justify-center gap-2 py-4 rounded-full text-xs font-mono font-bold tracking-widest uppercase"
              >
                <span>START A PROJECT</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>

              <div className="text-[10px] text-[#555863] font-mono tracking-wider text-center">
                DIGITAL • CONTENT • PRODUCTION • EXPERIENCES
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
