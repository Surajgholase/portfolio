"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from "lucide-react";
import {
  HERO_COUNTERS,
  MARQUEE_DISCIPLINES,
  PROFILE,
} from "@/lib/portfolio-data";
import {
  BlurTextReveal,
  CountUpStat,
  DualArrow,
  NUANCE_EASE,
  TypewriterCycle,
} from "./motion-primitives";

export function Hero() {
  const tickerItems = [...MARQUEE_DISCIPLINES, ...MARQUEE_DISCIPLINES];

  return (
    <section
      id="home"
      className="relative pt-16 bg-[#FAF9F5] paper-grain border-b border-[#C6C6C6] overflow-hidden"
    >
      {/* Subtle warm editorial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-[560px] h-[260px] rounded-full blur-[90px] opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(255,182,144,0.6) 0%, rgba(250,249,245,0) 72%)",
        }}
      />

      {/* Main 3-column architectural bento container (matching Nuance 49% / 33% / 18%) */}
      <div className="relative z-10 max-w-[1440px] mx-auto border-x border-[#C6C6C6]/0 xl:border-[#C6C6C6]">
        <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[calc(100svh-124px)] lg:min-h-[690px]">
          {/* Left Column — Per-Character Blur Headline + Live Typewriter */}
          <div className="lg:col-span-6 flex flex-col justify-between px-6 sm:px-10 lg:px-14 xl:px-16 py-12 sm:py-14 lg:py-14 border-b lg:border-b-0 lg:border-r border-[#C6C6C6]">
            {/* Top Meta Row */}
            <motion.div
              initial={{ opacity: 0.001, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: NUANCE_EASE }}
              className="flex flex-wrap items-center justify-between gap-4"
            >
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#F4F3EE] border border-[#C6C6C6]">
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#2F3131]">
                  {PROFILE.availability}
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#5D5F5F]">
                <MapPin className="w-3.5 h-3.5 text-[#EA6C11]" />
                <span>{PROFILE.location}</span>
              </div>
            </motion.div>

            {/* Centerpiece Per-Character Blur Reveal + Typewriter */}
            <div className="my-10 lg:my-auto py-4">
              <div className="mb-4 flex items-center gap-3">
                <span className="inline-block w-7 h-[1px] bg-[#EA6C11]" />
                <BlurTextReveal
                  as="p"
                  mode="char"
                  delay={0.05}
                  stagger={0.018}
                  duration={0.45}
                  text="JANBA GHOLASE · SOFTWARE ENGINEER"
                  className="text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.22em] text-[#0F1112]"
                />
              </div>

              <h1 className="font-editorial text-[2.95rem] sm:text-[4rem] lg:text-[4.1rem] xl:text-[4.85rem] leading-[1.04] tracking-[-0.03em] text-[#0F1112]">
                <BlurTextReveal
                  mode="char"
                  delay={0.22}
                  stagger={0.022}
                  duration={0.5}
                  text="I engineer software"
                  className="block"
                />
                <span className="block">
                  <BlurTextReveal
                    mode="char"
                    delay={0.62}
                    stagger={0.022}
                    duration={0.5}
                    text="built to "
                  />
                  <TypewriterCycle />
                </span>
              </h1>

              <BlurTextReveal
                as="p"
                mode="word"
                delay={0.8}
                stagger={0.03}
                duration={0.5}
                text={PROFILE.heroSupporting}
                className="mt-6 text-[15px] sm:text-[16px] leading-[1.65] text-[#454747] max-w-[500px]"
              />

              {/* CTA Group with Dual-Arrow Swap */}
              <motion.div
                initial={{ opacity: 0.001, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 1.05, ease: NUANCE_EASE }}
                className="mt-8 flex flex-wrap items-center gap-3"
              >
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#141414] text-[#FAF9F5] text-[13px] font-semibold tracking-[0.04em] transition-colors duration-200 hover:bg-[#EA6C11]"
                >
                  <span>Explore My Work</span>
                  <DualArrow className="w-4 h-4" />
                </a>

                <a
                  href={PROFILE.resumePath}
                  download="Janba_Gholase_Resume.pdf"
                  className="group inline-flex items-center gap-2 px-5 py-3.5 bg-[#FAF9F5] border border-[#C6C6C6] text-[#0F1112] text-[13px] font-semibold tracking-[0.04em] transition-colors duration-200 hover:border-[#0F1112] hover:bg-[#F4F3EE]"
                >
                  <Download className="w-4 h-4 text-[#EA6C11] transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-3 py-3.5 text-[13px] font-semibold text-[#2F3131] underline underline-offset-4 decoration-[#EA6C11]/70 hover:text-[#EA6C11] transition-colors"
                >
                  Contact Me
                </a>
              </motion.div>
            </div>

            {/* Bottom Meta — Social Links & Scroll Cue */}
            <motion.div
              initial={{ opacity: 0.001 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.25 }}
              className="pt-6 border-t border-[#E2E2E2] flex flex-wrap items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C6C6C6] text-[#2F3131] hover:border-[#141414] hover:bg-[#141414] hover:text-[#FAF9F5] transition-colors"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C6C6C6] text-[#2F3131] hover:border-[#141414] hover:bg-[#141414] hover:text-[#FAF9F5] transition-colors"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Send email to Janba Gholase"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#C6C6C6] text-[#2F3131] hover:border-[#141414] hover:bg-[#141414] hover:text-[#FAF9F5] transition-colors"
                >
                  <Mail className="w-4 h-4" />
                </a>
                <span className="hidden sm:inline-block ml-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#5D5F5F]">
                  {PROFILE.secondaryTitles}
                </span>
              </div>

              <a
                href="#about"
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5D5F5F] hover:text-[#EA6C11] transition-colors group"
              >
                <span>Scroll</span>
                <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Center + Right Split on Mobile (Portrait left, 3 stacked stats right — matching Nuance mobile!) */}
          <div className="lg:col-span-6 grid grid-cols-12">
            {/* Center Column — Portrait Frame */}
            <motion.div
              initial={{ opacity: 0.001 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.25, ease: NUANCE_EASE }}
              className="col-span-7 sm:col-span-8 relative flex flex-col justify-end bg-[#E8E5DE] border-r border-[#C6C6C6] overflow-hidden min-h-[360px] sm:min-h-[480px] lg:min-h-full group"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-4 left-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#0F1112]/45 z-10"
              >
                JG / 001
              </span>
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute top-4 right-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#EA6C11] z-10"
              >
                EST. 2023
              </span>

              <div className="relative w-full h-full flex-1">
                <img
                  src="/Janba.png"
                  alt="Portrait of Janba Gholase, Software Engineer"
                  className="w-full h-full object-cover object-top grayscale-[35%] contrast-[1.05] transition-all duration-700 ease-out group-hover:grayscale-0 group-hover:scale-[1.03]"
                  loading="eager"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#141414]/75 via-[#141414]/25 to-transparent"
                />
              </div>

              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-6 flex items-end justify-between gap-2 z-10">
                <div>
                  <p className="text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.2em] text-[#FAF9F5]/80">
                    Software Engineer
                  </p>
                  <p className="font-editorial text-xl sm:text-2xl leading-tight text-[#FAF9F5]">
                    Janba Gholase
                  </p>
                </div>
                <span className="h-7 w-7 sm:h-8 sm:w-8 rounded-full border border-[#FAF9F5]/40 flex items-center justify-center text-[#FAF9F5] text-[9px] sm:text-[10px] font-mono">
                  IN
                </span>
              </div>
            </motion.div>

            {/* Right Column — 3 Stacked Dynamic Count-Up Stat Cells */}
            <div className="col-span-5 sm:col-span-4 flex flex-col divide-y divide-[#C6C6C6] bg-[#FAF9F5]">
              {HERO_COUNTERS.map((stat, idx) => (
                <motion.div
                  key={stat.unit}
                  initial={{ opacity: 0.001 }}
                  animate={{ opacity: 1 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.35 + idx * 0.12,
                    ease: NUANCE_EASE,
                  }}
                  className="flex-1 flex flex-col justify-between p-4 sm:p-6 transition-colors duration-300 hover:bg-[#F4F3EE]"
                >
                  <span className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.2em] uppercase text-[#5D5F5F]">
                    0{idx + 1}
                  </span>
                  <div className="mt-4 lg:mt-0">
                    <p className="font-editorial text-[2.3rem] sm:text-[3.1rem] xl:text-[3.4rem] leading-none text-[#0F1112]">
                      <CountUpStat
                        target={stat.target}
                        suffix={stat.suffix}
                        duration={2000}
                        triggerOnView={false}
                        accentColor="#EA6C11"
                      />
                    </p>
                    <p className="mt-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-[#0F1112]">
                      {stat.unit}
                    </p>
                    <p className="hidden sm:block mt-2 text-[11.5px] leading-[1.45] text-[#5D5F5F]">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exact Nuance Horizontal Skill Marquee Rail (leftward, bordered cells, red-orange dot, continuous on hover!) */}
      <div
        aria-label="Core engineering disciplines"
        className="relative z-10 border-t border-[#C6C6C6] bg-[#FAF9F5] overflow-hidden"
      >
        <div className="animate-marquee flex items-stretch">
          {tickerItems.map((item, i) => (
            <div
              key={`${item}-${i}`}
              className="flex items-center gap-6 px-7 sm:px-9 py-5 border-l border-[#C6C6C6] shrink-0"
            >
              <span
                aria-hidden="true"
                className="inline-block w-2 h-2 rounded-full bg-[#E32E25] shrink-0"
              />
              <span className="text-[12px] font-semibold uppercase tracking-[0.18em] text-[#1A1C1C]">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
