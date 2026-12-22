"use client";

import { motion } from "framer-motion";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { NAV_LINKS, PROFILE } from "@/lib/portfolio-data";
import { DualArrow, NUANCE_EASE, RotatingFooterVerb } from "./motion-primitives";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#141414] paper-grain paper-grain-dark text-[#F6F4EE] overflow-hidden border-t border-[#2E2E2B]">
      {/* Static Concentric Burnt-Orange Wireframe Curves (matching Nuance!) */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 400"
        fill="none"
        className="pointer-events-none absolute right-0 bottom-0 w-[340px] sm:w-[460px] lg:w-[560px] h-auto opacity-30"
      >
        <circle cx="560" cy="390" r="140" stroke="#EA6C11" strokeWidth="1" />
        <circle cx="560" cy="390" r="210" stroke="#EA6C11" strokeWidth="0.9" />
        <circle cx="560" cy="390" r="280" stroke="#EA6C11" strokeWidth="0.8" />
        <circle cx="560" cy="390" r="350" stroke="#4A4943" strokeWidth="0.7" />
        <circle cx="560" cy="390" r="420" stroke="#30302E" strokeWidth="0.6" />
      </svg>

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 pt-20 pb-10">
        <motion.div
          initial={{ opacity: 0.001, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: NUANCE_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 pb-16 border-b border-[#2E2E2B]"
        >
          {/* Left — Wordmark & Exact Nuance Rotating-Verb Display Headline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-[#F6F4EE] text-[#141414] font-editorial text-lg leading-none">
                J
              </span>
              <span className="text-[13px] font-extrabold uppercase tracking-[0.2em] text-[#F6F4EE]">
                {PROFILE.displayName}
              </span>
            </div>

            <p className="font-editorial text-[2.3rem] sm:text-[3.15rem] leading-[1.12] tracking-[-0.025em] text-[#F6F4EE] max-w-xl">
              <span className="block">
                Let&apos;s{" "}
                <RotatingFooterVerb className="italic text-[#FF8D4A]" />
              </span>
              <span className="block">incredible software</span>
              <span className="block">together.</span>
            </p>

            <p className="text-[14px] leading-[1.65] text-[#A8A49A] max-w-md">
              Designed with purpose. Built with engineering. Based in{" "}
              {PROFILE.location}.
            </p>

            {/* Social Tiles */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#262626] border border-[#30302E] text-[#C2BFB6] hover:border-[#EA6C11] hover:text-[#F6F4EE] transition-colors"
              >
                <Github className="w-4 h-4" />
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#262626] border border-[#30302E] text-[#C2BFB6] hover:border-[#EA6C11] hover:text-[#F6F4EE] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#262626] border border-[#30302E] text-[#C2BFB6] hover:border-[#EA6C11] hover:text-[#F6F4EE] transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Right — Navigation Columns with Dual-Arrow Diagonal Swap */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-8 lg:pl-12">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C897F] mb-5">
                Navigation
              </p>
              <ul className="space-y-3">
                {NAV_LINKS.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#D6D3C9] hover:text-[#FF8D4A] transition-colors"
                    >
                      <span>{link.label}</span>
                      <DualArrow className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C897F] mb-5">
                Connect
              </p>
              <ul className="space-y-3">
                <li>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#D6D3C9] hover:text-[#FF8D4A] transition-colors"
                  >
                    <span>GitHub</span>
                    <DualArrow className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#D6D3C9] hover:text-[#FF8D4A] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <DualArrow className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#D6D3C9] hover:text-[#FF8D4A] transition-colors"
                  >
                    <span>Email</span>
                    <DualArrow className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
                <li>
                  <a
                    href={PROFILE.resumePath}
                    download="Janba_Gholase_Resume.pdf"
                    className="group inline-flex items-center gap-2 text-[14px] font-medium text-[#D6D3C9] hover:text-[#FF8D4A] transition-colors"
                  >
                    <span>Resume PDF</span>
                    <DualArrow className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#8C897F]">
          <p>
            &copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights
            reserved.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1C1C1A] border border-[#2E2E2B] text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D6D3C9] hover:border-[#EA6C11] hover:text-[#F6F4EE] transition-colors cursor-pointer"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
