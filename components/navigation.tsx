"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/portfolio-data";
import { DualArrow, NUANCE_EASE } from "./motion-primitives";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.href.slice(1))
    ).filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    sections.forEach((sec) => observer.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 border-b border-[#C6C6C6] ${
          scrolled
            ? "bg-[#FAF9F5]/95 backdrop-blur-md shadow-[0_1px_16px_rgba(15,17,18,0.04)]"
            : "bg-[#FAF9F5]"
        }`}
      >
        <div className="max-w-[1440px] mx-auto h-16 flex items-stretch justify-between">
          {/* Left Wordmark Cell */}
          <a
            href="#home"
            className="flex items-center gap-3 px-5 sm:px-8 lg:border-r border-[#C6C6C6] shrink-0 group transition-colors hover:bg-[#F3F1EA]/70"
            aria-label="Janba Gholase — Home"
          >
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-sm bg-[#141414] text-[#FAF9F5] font-editorial text-sm leading-none transition-transform duration-300 group-hover:scale-105">
              J
            </span>
            <span className="text-[12px] sm:text-[13px] font-extrabold tracking-[0.16em] uppercase text-[#0F1112]">
              Janba Gholase
            </span>
          </a>

          {/* Center Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-stretch justify-center flex-1 px-4"
          >
            {NAV_LINKS.map(({ label, href }) => {
              const id = href.slice(1);
              const isActive = activeSection === id;
              return (
                <a
                  key={label}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative flex items-center px-4 xl:px-5 text-[12px] font-semibold tracking-[0.06em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-[#0F1112]"
                      : "text-[#5D5F5F] hover:text-[#0F1112]"
                  }`}
                >
                  <span className="relative z-10">{label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="active-nav-indicator"
                      className="absolute bottom-0 left-4 right-4 h-[2px] bg-[#EA6C11]"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Availability CTA Cell + Mobile Toggle */}
          <div className="flex items-stretch border-l border-[#C6C6C6] shrink-0">
            <a
              href="#contact"
              className="hidden sm:flex items-center gap-2.5 px-6 lg:px-7 bg-[#141414] text-[#FAF9F5] text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors duration-200 hover:bg-[#262626] group"
            >
              <span>Let&apos;s Talk</span>
              <DualArrow className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden flex items-center justify-center w-16 text-[#0F1112] hover:bg-[#F3F1EA] transition-colors sm:border-l border-[#C6C6C6]/70"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full-Height Editorial Navigation Drawer (matching Nuance Phone Open) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: NUANCE_EASE }}
            className="fixed top-16 inset-x-0 bottom-0 z-40 bg-[#FAF9F5] flex flex-col justify-between lg:hidden overflow-y-auto"
          >
            <div className="divide-y divide-[#C6C6C6] border-b border-[#C6C6C6]">
              {NAV_LINKS.map(({ label, href }, i) => {
                const isActive = activeSection === href.slice(1);
                return (
                  <motion.a
                    key={label}
                    href={href}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.045, duration: 0.28, ease: NUANCE_EASE }}
                    onClick={() => setMobileOpen(false)}
                    className={`group flex items-center justify-between px-6 py-5 transition-colors ${
                      isActive
                        ? "bg-[#F4F3EE] text-[#0F1112]"
                        : "text-[#2F3131] hover:bg-[#F4F3EE]"
                    }`}
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[11px] text-[#EA6C11]">
                        0{i + 1}
                      </span>
                      <span className="font-editorial text-[2rem] leading-none">
                        {label}
                      </span>
                    </span>
                    <DualArrow className="w-5 h-5 text-[#5D5F5F]" />
                  </motion.a>
                );
              })}
            </div>

            <div className="p-6 bg-[#F4F3EE] border-t border-[#C6C6C6] flex flex-col gap-4">
              <div className="flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F3131]">
                {PROFILE.availability}
              </div>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="group inline-flex items-center justify-center gap-2 w-full py-4 px-5 bg-[#141414] text-[#FAF9F5] text-xs font-semibold uppercase tracking-[0.12em] hover:bg-[#EA6C11] transition-colors"
              >
                <span>Let&apos;s Talk</span>
                <DualArrow className="w-4 h-4" />
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
