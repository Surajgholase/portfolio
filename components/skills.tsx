"use client";

import { motion } from "framer-motion";
import {
  CheckSquare,
  Code2,
  Database,
  Globe,
  Layers,
  Server,
  Smartphone,
  Terminal,
  Wrench,
} from "lucide-react";
import { SKILL_GROUPS } from "@/lib/portfolio-data";
import {
  BlurTextReveal,
  NUANCE_EASE,
  SpinningBorderCard,
} from "./motion-primitives";

const GROUP_ICONS = [
  Code2,
  Globe,
  Server,
  Database,
  Smartphone,
  Wrench,
  CheckSquare,
];

const TOOL_TILES = [
  { label: "React", short: "Re", tint: "#DAE2FF", fg: "#1C4ED8" },
  { label: "Next.js", short: "Nx", tint: "#E6E4DD", fg: "#141414" },
  { label: "TypeScript", short: "TS", tint: "#DBEAFE", fg: "#1D4ED8" },
  { label: "Node.js", short: "Nd", tint: "#DCFCE7", fg: "#15803D" },
  { label: "Java", short: "Jv", tint: "#FFEDE6", fg: "#C85A1E" },
  { label: "Android", short: "An", tint: "#E3F9E5", fg: "#008B1D" },
  { label: "PostgreSQL", short: "PG", tint: "#E0E7FF", fg: "#3730A3" },
  { label: "MongoDB", short: "Mg", tint: "#D1FAE5", fg: "#047857" },
  { label: "Docker", short: "Dk", tint: "#E0F2FE", fg: "#0369A1" },
];

const FLAGSHIP_PILLARS = [
  {
    index: "01",
    title: "Web & Android Interfaces",
    icon: Layers,
    summary:
      "Fast, accessible web modules with React.js, Next.js, and Tailwind CSS alongside native Android apps in Java and Android Studio.",
    stack: ["React.js", "Next.js", "TypeScript", "Android Studio"],
  },
  {
    index: "02",
    title: "Backend APIs & Services",
    icon: Terminal,
    summary:
      "RESTful Node.js and Express.js services with session-based authentication, protected endpoints, and microservices principles.",
    stack: ["Node.js", "Express.js", "RESTful APIs", "Postman"],
  },
  {
    index: "03",
    title: "Data, Caching & Delivery",
    icon: Database,
    summary:
      "Relational and NoSQL schema design, indexing, Redis caching, Firebase/Firestore real-time sync, and Git/CI-CD engineering practices.",
    stack: ["PostgreSQL", "SQLite", "Firebase", "Docker"],
  },
] as const;

export function Skills() {
  const toolTrack = [...TOOL_TILES, ...TOOL_TILES];

  return (
    <section
      id="skills"
      className="relative bg-[#141414] paper-grain paper-grain-dark text-[#F6F4EE] border-b border-[#2E2E2B] py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Header + Right-side Nuance Tool Icon Marquee (single row, 72x72, gap 40px, edge fade mask!) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-14">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: NUANCE_EASE }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#FF8D4A]">
                04
              </span>
              <span className="w-8 h-[1px] bg-[#2E2E2B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C897F]">
                Expertise &amp; Stack
              </span>
            </motion.div>

            <h2 className="font-editorial text-[2.45rem] sm:text-[3.3rem] lg:text-[3.7rem] leading-[1.05] tracking-[-0.025em] text-[#F6F4EE]">
              <BlurTextReveal mode="word" inView text="Tools, languages &" className="inline" />{" "}
              <BlurTextReveal
                mode="word"
                inView
                delay={0.2}
                text="craft."
                className="inline italic text-[#FF8D4A]"
              />
            </h2>
          </div>

          <div className="lg:col-span-7 overflow-hidden marquee-fade-mask py-2">
            <div className="animate-marquee flex items-center gap-10">
              {toolTrack.map((tool, i) => (
                <div
                  key={`${tool.label}-${i}`}
                  title={tool.label}
                  className="flex flex-col items-center gap-2 shrink-0 opacity-75 hover:opacity-100 transition-opacity duration-300"
                >
                  <div
                    className="h-[72px] w-[72px] rounded-[8px] flex items-center justify-center font-editorial text-[1.65rem] font-medium tracking-tight border border-white/10"
                    style={{ backgroundColor: tool.tint, color: tool.fg }}
                  >
                    {tool.short}
                  </div>
                  <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[#A8A49A]">
                    {tool.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3 Flagship Nuance Dark Expertise Cards with 0→360deg Spinning Gradient Border on Hover! */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-14">
          {FLAGSHIP_PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0.001, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: idx * 0.08, ease: NUANCE_EASE }}
              >
                <SpinningBorderCard className="h-full">
                  <div className="p-7 sm:p-8 flex flex-col justify-between gap-7 h-full">
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-sm bg-[#141414] border border-[#2E2E2B] text-[#FF8D4A]">
                          <Icon className="w-4 h-4" />
                        </span>
                        <span className="font-mono text-[11px] text-[#686A65]">
                          {pillar.index}
                        </span>
                      </div>
                      <h3 className="font-editorial text-[1.8rem] leading-tight text-[#F6F4EE]">
                        {pillar.title}
                      </h3>
                      <p className="mt-3 text-[13.5px] leading-[1.65] text-[#A8A49A]">
                        {pillar.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {pillar.stack.map((item) => (
                        <span
                          key={item}
                          className="px-2.5 py-1 text-[11px] font-medium bg-[#141414] border border-[#2E2E2B] text-[#DCD9D0]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpinningBorderCard>
              </motion.div>
            );
          })}
        </div>

        {/* Complete 7-Category Joined Hairline Skill Index (no fake percentages) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#2E2E2B]">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = GROUP_ICONS[idx] ?? Code2;
            const isLast = idx === SKILL_GROUPS.length - 1;
            return (
              <motion.div
                key={group.title}
                initial={{ opacity: 0.001, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: (idx % 3) * 0.05,
                  ease: NUANCE_EASE,
                }}
                className={`group relative border-r border-b border-[#2E2E2B] bg-[#181816] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300 hover:bg-[#1F1F1C] ${
                  isLast ? "md:col-span-2 lg:col-span-3" : ""
                }`}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute top-3 left-3 w-2.5 h-2.5 border-t border-l border-[#FF8D4A]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-3 right-3 w-2.5 h-2.5 border-b border-r border-[#FF8D4A]"
                />

                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <Icon className="w-4 h-4 text-[#FF8D4A]" />
                      <h3 className="font-editorial text-[1.5rem] leading-tight text-[#F6F4EE]">
                        {group.title}
                      </h3>
                    </div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-[#686A65] group-hover:text-[#FF8D4A] transition-colors">
                      {group.index}
                    </span>
                  </div>
                  <p className="text-[13px] leading-[1.55] text-[#9E9B92] max-w-2xl">
                    {group.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-[11.5px] font-medium bg-[#141414] border border-[#2E2E2B] text-[#DCD9D0] transition-colors duration-200 hover:border-[#FF8D4A] hover:text-[#F6F4EE]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
