"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import {
  Code2,
  Database,
  Flame,
  MousePointer2,
  Server,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import {
  ABOUT_FACTS,
  ABOUT_PARAGRAPHS,
  CAPABILITY_CARDS,
  PROFILE,
} from "@/lib/portfolio-data";
import {
  BlurTextReveal,
  CountUpStat,
  DualArrow,
  NUANCE_EASE,
} from "./motion-primitives";

const CAP_ICONS = [
  Code2,
  Server,
  Database,
  Smartphone,
  Flame,
  ShieldCheck,
];

const CRAFT_PILLS = [
  "Clean Architecture",
  "RESTful APIs",
  "Schema Design",
  "Query Indexing",
  "Agile Delivery",
  "Code Reviews",
  "Unit Testing",
  "Responsive UI",
];

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Scroll-reactive float accents echoing Nuance's Pyramid & Sphere
  const pyramidY = useTransform(scrollYProgress, [0, 1], [-18, 22]);
  const pyramidRotate = useTransform(scrollYProgress, [0, 1], [3, 12]);
  const sphereY = useTransform(scrollYProgress, [0, 1], [20, -18]);
  const sphereRotate = useTransform(scrollYProgress, [0, 1], [48, 72]);

  const craftMarquee = [...CRAFT_PILLS, ...CRAFT_PILLS];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#FAF9F5] paper-grain border-b border-[#C6C6C6] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      {/* Ambient soft peach glow matching Nuance About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-32 w-[480px] h-[480px] rounded-full blur-[120px] opacity-35"
        style={{
          background:
            "radial-gradient(circle, rgba(255,182,144,0.55) 0%, rgba(250,249,245,0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Heading Row + Floating Geometric Wireframes (echoing Nuance's What I Do) */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-14">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: NUANCE_EASE }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#EA6C11]">
                01
              </span>
              <span className="w-8 h-[1px] bg-[#C6C6C6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D5F5F]">
                About &amp; Capabilities
              </span>
            </motion.div>

            <h2 className="font-editorial text-[2.45rem] sm:text-[3.3rem] lg:text-[3.7rem] leading-[1.06] tracking-[-0.025em] text-[#0F1112]">
              <BlurTextReveal
                mode="word"
                inView
                text="Engineering ideas into"
                className="inline"
              />{" "}
              <BlurTextReveal
                mode="word"
                inView
                delay={0.22}
                text="digital experiences."
                className="inline italic text-[#EA6C11]"
              />
            </h2>
          </div>

          {/* Two Floating + Scroll-Reactive Halftone Wireframe Forms */}
          <div className="hidden md:flex items-center gap-5 shrink-0 pr-2" aria-hidden="true">
            <motion.div
              style={{ y: pyramidY, rotate: pyramidRotate }}
              className="p-2 border border-[#FFB690] bg-[#FAF9F5]/80"
            >
              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                fill="none"
                className="animate-float-pyramid"
              >
                <polygon
                  points="40,10 70,64 10,64"
                  stroke="#141414"
                  strokeWidth="1.2"
                  fill="#F4F3EE"
                />
                <line x1="40" y1="10" x2="40" y2="64" stroke="#EA6C11" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="25" y1="37" x2="55" y2="37" stroke="#5D5F5F" strokeWidth="0.9" />
                <line x1="17" y1="51" x2="63" y2="51" stroke="#5D5F5F" strokeWidth="0.9" />
                <circle cx="40" cy="10" r="2.5" fill="#EA6C11" />
              </svg>
            </motion.div>

            <motion.div
              style={{ y: sphereY, rotate: sphereRotate }}
              className="p-2 border border-[#FFB690] bg-[#FAF9F5]/80"
            >
              <svg
                width="68"
                height="68"
                viewBox="0 0 80 80"
                fill="none"
                className="animate-float-sphere"
              >
                <circle cx="40" cy="40" r="28" stroke="#141414" strokeWidth="1.2" fill="#F4F3EE" />
                <ellipse cx="40" cy="40" rx="28" ry="11" stroke="#EA6C11" strokeWidth="1" />
                <ellipse cx="40" cy="40" rx="11" ry="28" stroke="#5D5F5F" strokeWidth="0.9" strokeDasharray="3 3" />
              </svg>
            </motion.div>
          </div>
        </div>

        {/* Exact Nuance 3x2 Curtain-Fill Capabilities Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#C6C6C6] mb-16 sm:mb-20">
          {CAPABILITY_CARDS.map((card, idx) => {
            const Icon = CAP_ICONS[idx] ?? Code2;
            return (
              <motion.article
                key={card.title}
                initial={{ opacity: 0.001, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.55,
                  delay: (idx % 3) * 0.06,
                  ease: NUANCE_EASE,
                }}
                className="group relative overflow-hidden border-r border-b border-[#C6C6C6] bg-[#FAF9F5] p-7 sm:p-9 min-h-[260px] flex flex-col justify-between gap-8"
              >
                {/* Exact Nuance #262626 curtain bar: 3px static on mobile, expands 3px -> 100% on desktop hover! */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] bg-[#262626] md:transition-[height] md:duration-500 md:ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:h-full z-0"
                />

                {/* Icon inside 4 viewfinder corner brackets (#1C6FFA -> #EA6C11 on hover) */}
                <div className="relative z-10 flex items-start justify-between gap-4">
                  <div className="relative h-12 w-12 flex items-center justify-center">
                    <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#1C6FFA] transition-colors duration-300 md:group-hover:border-[#EA6C11]" />
                    <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#1C6FFA] transition-colors duration-300 md:group-hover:border-[#EA6C11]" />
                    <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#1C6FFA] transition-colors duration-300 md:group-hover:border-[#EA6C11]" />
                    <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#1C6FFA] transition-colors duration-300 md:group-hover:border-[#EA6C11]" />
                    <Icon className="w-5 h-5 text-[#001946] transition-colors duration-300 md:group-hover:text-[#FAF9F5]" />
                  </div>

                  <span className="font-mono text-[11px] text-[#5D5F5F] transition-colors duration-300 md:group-hover:text-[#B2ADA1]">
                    {card.index}
                  </span>
                </div>

                <div className="relative z-10">
                  <h3 className="font-editorial text-[1.7rem] leading-tight text-[#1A1C1C] transition-colors duration-300 md:group-hover:text-[#FAF9F5]">
                    {card.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.6] text-[#454747] transition-colors duration-300 md:group-hover:text-[#D6D3C9]">
                    {card.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full bg-[#EFEEE6] text-[10.5px] font-semibold text-[#2F3131] transition-colors duration-300 md:group-hover:bg-[#FAF9F5]/12 md:group-hover:text-[#FAF9F5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Joined Editorial About & Craftsmanship Bento Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 border border-[#C6C6C6] bg-[#FAF9F5]">
          {/* Left Story Column */}
          <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-[#C6C6C6] flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#EA6C11]">
                Background
              </p>
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: NUANCE_EASE }}
                  className="text-[15px] leading-[1.7] text-[#3A3C39]"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-6 pt-2">
              <a
                href={PROFILE.resumePath}
                download="Janba_Gholase_Resume.pdf"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#0F1112] border-b border-[#0F1112] pb-1 hover:text-[#EA6C11] hover:border-[#EA6C11] transition-colors"
              >
                <span>Download Latest Resume</span>
                <DualArrow className="w-3.5 h-3.5" />
              </a>
              <a
                href="#experience"
                className="group inline-flex items-center gap-2 text-[13px] font-semibold text-[#5D5F5F] hover:text-[#0F1112] transition-colors"
              >
                <span>Career Timeline</span>
                <DualArrow className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Bento Craftsmanship Cells */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2">
            {/* Floating Craftsmanship Card (offset -12/+12px -> snaps 0/0 on hover!) */}
            <div className="relative p-7 sm:p-8 border-b sm:border-r border-[#C6C6C6] bg-[#F4F3EE] overflow-hidden min-h-[230px] flex flex-col justify-between group">
              {/* Soft radial #DAE2FF sheen underneath */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "radial-gradient(60% 60% at 50% 50%, #DAE2FF 0%, rgba(255,255,255,0) 100%)",
                }}
              />
              <div
                className="relative z-10 bg-[#FFFFFF] border border-[#C6C6C6] p-5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] -translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0"
                style={{
                  boxShadow:
                    "0 14px 28px rgba(74,92,117,0.16), 0 4px 10px rgba(74,92,117,0.12)",
                }}
              >
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#EA6C11]">
                  Craftsmanship
                </p>
                <p className="mt-2 font-editorial text-[1.5rem] leading-tight text-[#0F1112]">
                  Clean code &amp; predictable systems.
                </p>
                <p className="mt-1.5 text-[12px] text-[#5D5F5F] leading-relaxed">
                  Structured modules, validated APIs, and responsive UI states.
                </p>
              </div>

              <span
                aria-hidden="true"
                className="relative z-10 self-end mt-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#141414] text-[#FAF9F5] text-[10px] font-semibold transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] -translate-x-1 translate-y-1.5 group-hover:translate-x-0 group-hover:translate-y-0"
              >
                <MousePointer2 className="w-3 h-3" />
                Inspect
              </span>
            </div>

            {/* Animated Agile Collaboration Waypoint Cursors (neutral role labels — no fake names!) */}
            <div className="relative p-7 sm:p-8 border-b border-[#C6C6C6] bg-[#EEFFEB]/60 min-h-[230px] overflow-hidden flex flex-col justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#008B1D]">
                  Collaboration
                </p>
                <p className="mt-1.5 font-editorial text-[1.55rem] leading-tight text-[#0F1112]">
                  Agile Team Workflow
                </p>
              </div>

              {/* Automated waypoint cursor loops */}
              <div className="relative h-24 w-full" aria-hidden="true">
                <motion.div
                  animate={{
                    x: [0, 56, 28, 0],
                    y: [0, 18, 42, 0],
                  }}
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute top-2 left-2 inline-flex items-center gap-1.5"
                >
                  <MousePointer2 className="w-3.5 h-3.5 text-[#E954CE] fill-[#E954CE] -rotate-12" />
                  <span className="px-2.5 py-0.5 rounded-full bg-[#E954CE] text-white text-[10px] font-semibold shadow-sm">
                    Frontend
                  </span>
                </motion.div>

                <motion.div
                  animate={{
                    x: [0, -48, -18, 0],
                    y: [0, -20, 12, 0],
                  }}
                  transition={{
                    duration: 6.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5"
                >
                  <MousePointer2 className="w-3.5 h-3.5 text-[#00A825] fill-[#00A825] -rotate-12" />
                  <span className="px-2.5 py-0.5 rounded-full bg-[#00A825] text-white text-[10px] font-semibold shadow-sm">
                    Backend
                  </span>
                </motion.div>
              </div>

              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#454747]">
                4-Member Agile Sprint Experience
              </p>
            </div>

            {/* Rightward Engineering Principles Ticker + Academic Snapshot */}
            <div className="sm:col-span-2 flex flex-col justify-between">
              <div className="grid grid-cols-2 divide-x divide-[#C6C6C6] border-b border-[#C6C6C6]">
                {ABOUT_FACTS.slice(2).map((fact) => (
                  <div key={fact.label} className="p-5 sm:p-6">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F]">
                      {fact.label}
                    </p>
                    <p className="mt-1.5 text-[14px] font-semibold text-[#0F1112]">
                      {fact.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Rightward scrolling pill ticker (matching Nuance Design Thinking ticker!) */}
              <div className="py-5 overflow-hidden bg-[#F4F3EE]/60">
                <div className="animate-marquee-right flex items-center gap-6 px-3">
                  {craftMarquee.map((pill, i) => (
                    <span
                      key={`${pill}-${i}`}
                      className="px-4 py-1.5 rounded-full bg-[#FAF9F5] border border-[#C6C6C6] text-[11px] font-semibold text-[#2F3131] shrink-0"
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#C6C6C6] px-6 py-4 flex items-center justify-between gap-4 bg-[#FAF9F5]">
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#5D5F5F]">
                  Combined API &amp; Query Gain
                </span>
                <span className="font-editorial text-[1.7rem] leading-none text-[#0F1112]">
                  <CountUpStat target={25} suffix="%" duration={1800} accentColor="#EA6C11" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
