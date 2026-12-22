"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  Bookmark,
  Check,
  ExternalLink,
  Github,
  Search,
  Smartphone,
  X,
} from "lucide-react";
import {
  MOBILE_PROJECTS,
  PROJECTS,
  type ProjectItem,
} from "@/lib/portfolio-data";
import { BlurTextReveal, DualArrow, NUANCE_EASE } from "./motion-primitives";

const RIBBON_CONFIG = [
  {
    primaryBg: "#E1E0FF",
    secondaryBg: "#F4F3EE",
    primaryText: "Real Estate Admin",
    secondaryText: "Full-Stack · SQLite",
    targetRotate: -3,
  },
  {
    primaryBg: "#FFDF92",
    secondaryBg: "#FAF9F5",
    primaryText: "Udaan Jobs Portal",
    secondaryText: "5-Page Responsive UI",
    targetRotate: 5,
  },
  {
    primaryBg: "#DAE2FF",
    secondaryBg: "#F4F3EE",
    primaryText: "AI Classroom",
    secondaryText: "React · OpenAI API",
    targetRotate: -5,
  },
  {
    primaryBg: "#B8FFB5",
    secondaryBg: "#FAF9F5",
    primaryText: "Chat Portal",
    secondaryText: "Real-Time · Socket.io",
    targetRotate: 0,
  },
] as const;

const RIBBON_SHADOW =
  "0 0.6px 0.6px -1.25px rgba(0,0,0,0.18), 0 2.29px 2.29px -2.5px rgba(0,0,0,0.16), 0 10px 10px -3.75px rgba(0,0,0,0.06)";

function UdaanSchematicPreview() {
  const categories = ["Engineering", "Design", "Marketing", "Finance"];
  const mockRoles = [
    { title: "Frontend Developer", meta: "Full-Time · Remote", tag: "UI" },
    { title: "Backend Engineer", meta: "Full-Time · Hybrid", tag: "API" },
    { title: "Product Analyst", meta: "Contract · On-site", tag: "Data" },
  ];

  return (
    <div className="relative w-full h-full min-h-[240px] sm:min-h-[290px] bg-[#F3F1EA] p-4 sm:p-5 flex flex-col justify-between overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-45 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(#C2BEB2 0.8px, transparent 0.8px)",
          backgroundSize: "14px 14px",
        }}
      />

      <div className="relative z-10 flex items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#141414] text-[#FAF9F5] font-mono text-[9.5px] uppercase tracking-[0.14em]">
          Udaan Jobs
        </span>
        <span className="px-2 py-0.5 bg-[#FAF9F5] border border-[#C6C6C6] font-mono text-[9px] uppercase tracking-[0.12em] text-[#5D5F5F]">
          CSS Layout Preview
        </span>
      </div>

      <div className="relative z-10 flex-1 bg-[#FAF9F5] border border-[#C6C6C6] flex flex-col overflow-hidden">
        <div className="px-3.5 py-2 border-b border-[#E2E2E2] flex items-center justify-between bg-[#FFFFFF]">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#EA6C11]" />
            <span className="text-[10.5px] font-bold text-[#0F1112]">
              Udaan Jobs
            </span>
          </div>
          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#F4F3EE] border border-[#C6C6C6] text-[9px] text-[#2F3131]">
            <Search className="w-2.5 h-2.5" />
            <span>8 categories</span>
          </div>
        </div>

        <div className="px-3.5 py-2.5 border-b border-[#E2E2E2] flex flex-wrap gap-1.5 bg-[#FAF9F5]">
          {categories.map((cat, i) => (
            <span
              key={cat}
              className={`px-2 py-0.5 text-[8.5px] font-semibold uppercase tracking-[0.08em] border ${
                i === 0
                  ? "bg-[#141414] border-[#141414] text-[#FAF9F5]"
                  : "bg-[#FFFFFF] border-[#C6C6C6] text-[#5D5F5F]"
              }`}
            >
              {cat}
            </span>
          ))}
        </div>

        <div className="p-3 space-y-2 flex-1 flex flex-col justify-center">
          {mockRoles.map((role, i) => (
            <div
              key={role.title}
              className="flex items-center justify-between gap-2 px-3 py-2 bg-[#FFFFFF] border border-[#E2E2E2]"
            >
              <div className="min-w-0">
                <p className="text-[10.5px] font-bold text-[#0F1112] truncate">
                  {role.title}
                </p>
                <p className="text-[8.5px] text-[#5D5F5F]">{role.meta}</p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="px-1.5 py-0.5 bg-[#FFEDE6] text-[#EA6C11] font-mono text-[8.5px] uppercase">
                  {role.tag}
                </span>
                <Bookmark
                  className={`w-3 h-3 ${
                    i === 0 ? "text-[#EA6C11] fill-[#EA6C11]" : "text-[#909191]"
                  }`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Exact Nuance Sticky-Stacked Project Card with counter-angled crossing marquee ribbons.
 */
function StickyProjectCard({
  project,
  index,
  isDesktop,
  onSelect,
}: {
  project: ProjectItem;
  index: number;
  isDesktop: boolean;
  onSelect: (project: ProjectItem) => void;
}) {
  const prefersReduced = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cfg = RIBBON_CONFIG[index % RIBBON_CONFIG.length];

  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ["start end", "end start"],
  });

  // Scroll-driven counter-motion on the crossing ±6° ribbons (measured ±175px on Nuance!)
  const ribbonAX = useTransform(scrollYProgress, [0, 1], [150, -150]);
  const ribbonBX = useTransform(scrollYProgress, [0, 1], [-150, 150]);

  // Subtle card stacking rotation (desktop ±3°/±5°/0°; mobile vertical scale + opacity!)
  const cardRotate = useTransform(
    scrollYProgress,
    [0.2, 0.55, 0.85],
    [0, 0, isDesktop && !prefersReduced ? cfg.targetRotate : 0]
  );
  const cardScale = useTransform(
    scrollYProgress,
    [0.45, 0.92],
    [1, prefersReduced ? 1 : isDesktop ? 0.965 : 0.955]
  );
  const cardOpacity = useTransform(
    scrollYProgress,
    [0.6, 0.95],
    [1, isDesktop ? 0.96 : 0.86]
  );

  const primaryRepeats = Array.from({ length: 8 }, () => cfg.primaryText);
  const secondaryRepeats = Array.from({ length: 8 }, () => cfg.secondaryText);

  return (
    <div
      ref={wrapperRef}
      className="relative h-[92svh] sm:h-[96svh] lg:h-[100svh]"
      style={{ zIndex: index + 1 }}
    >
      <div
        className="sticky top-0 h-[92svh] sm:h-[96svh] lg:h-[100svh] flex items-center justify-center px-4 sm:px-8"
        style={{ perspective: "1200px" }}
      >
        {/* Crossing Diagonal Marquee Ribbon A (+6deg, color-matched!) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: prefersReduced ? 0 : ribbonAX,
            rotate: 6,
            backgroundColor: cfg.primaryBg,
            boxShadow: RIBBON_SHADOW,
          }}
          className="pointer-events-none absolute inset-x-[-14%] h-[50px] lg:h-[76px] border-y border-[#C6C6C6] flex items-center overflow-hidden z-0"
        >
          <div className="animate-marquee-fast flex items-center gap-14 whitespace-nowrap">
            {primaryRepeats.map((txt, i) => (
              <span
                key={`a-${i}`}
                className="flex items-center gap-14 text-[13px] lg:text-[17px] font-bold uppercase tracking-[0.18em] text-[#141414]"
              >
                {txt}
                <span className="w-2 h-2 rounded-full bg-[#141414]/40" />
              </span>
            ))}
          </div>
        </motion.div>

        {/* Crossing Diagonal Marquee Ribbon B (-6deg) */}
        <motion.div
          aria-hidden="true"
          style={{
            x: prefersReduced ? 0 : ribbonBX,
            rotate: -6,
            backgroundColor: cfg.secondaryBg,
            boxShadow: RIBBON_SHADOW,
          }}
          className="pointer-events-none absolute inset-x-[-14%] h-[50px] lg:h-[76px] border-y border-[#C6C6C6] flex items-center overflow-hidden z-0"
        >
          <div className="animate-marquee flex items-center gap-14 whitespace-nowrap">
            {secondaryRepeats.map((txt, i) => (
              <span
                key={`b-${i}`}
                className="flex items-center gap-14 text-[12px] lg:text-[15px] font-mono uppercase tracking-[0.2em] text-[#2F3131]"
              >
                {txt}
                <span className="w-1.5 h-1.5 rounded-full bg-[#EA6C11]" />
              </span>
            ))}
          </div>
        </motion.div>

        {/* Sticky Project Card (matches Nuance's ~860x440 split card with crisp hover!) */}
        <motion.article
          style={{
            rotate: cardRotate,
            scale: cardScale,
            opacity: cardOpacity,
            transformStyle: "preserve-3d",
            boxShadow:
              "0 24px 60px rgba(15,17,18,0.12), 0 6px 18px rgba(15,17,18,0.06)",
          }}
          onClick={() => onSelect(project)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              onSelect(project);
            }
          }}
          className="group relative z-10 w-full max-w-[920px] bg-[#FAF9F5] border border-[#C6C6C6] transition-colors duration-300 hover:border-[#5D5F5F] p-4 sm:p-6 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA6C11]"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
            {/* Thumbnail / Preview Frame (scales 1 -> 1.05 on card hover!) */}
            <div className="lg:col-span-6 relative overflow-hidden border border-[#C6C6C6] bg-[#FFFFFF]">
              {project.previewType === "udaan-schematic" ? (
                <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]">
                  <UdaanSchematicPreview />
                </div>
              ) : (
                <div className="flex flex-col h-full">
                  <div className="px-3 py-1.5 border-b border-[#E2E2E2] bg-[#FAF9F5] flex items-center justify-between">
                    <div className="flex items-center gap-1" aria-hidden="true">
                      <span className="w-2 h-2 rounded-full bg-[#C6C6C6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C6C6C6]" />
                      <span className="w-2 h-2 rounded-full bg-[#C6C6C6]" />
                    </div>
                    <span className="font-mono text-[9px] text-[#5D5F5F] truncate">
                      {project.title}
                    </span>
                    <span className="w-6" aria-hidden="true" />
                  </div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE9E0] flex-1">
                    <img
                      src={project.image}
                      alt={project.imageAlt || project.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Right Editorial Info Column */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-5 py-1">
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EA6C11]">
                    Project {project.index}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFEEE6] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#2F3131]">
                    {project.categoryLabel}
                  </span>
                </div>

                <h3 className="font-editorial text-[1.95rem] sm:text-[2.35rem] leading-[1.08] tracking-[-0.02em] text-[#0F1112]">
                  {project.title}
                </h3>
                <p className="mt-3 text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#454747] line-clamp-3">
                  {project.description}
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full bg-[#F4F3EE] border border-[#C6C6C6] text-[11px] font-semibold text-[#2F3131]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-3 border-t border-[#E2E2E2] flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.1em] text-[#0F1112] group-hover:text-[#EA6C11] transition-colors">
                      Open Case Study
                    </span>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold text-[#5D5F5F] hover:text-[#0F1112] transition-colors"
                      >
                        <Github className="w-3.5 h-3.5" />
                        Code
                      </a>
                    )}
                  </div>

                  {/* Nuance Circular Dual-Arrow Button */}
                  <span
                    aria-hidden="true"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#EFEEE6] border border-[#C6C6C6] text-[#0F1112] transition-colors duration-300 group-hover:bg-[#141414] group-hover:border-[#141414] group-hover:text-[#FAF9F5]"
                  >
                    <DualArrow className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.article>
      </div>
    </div>
  );
}

function ProjectDetailModal({
  project,
  onClose,
}: {
  project: ProjectItem | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#141414]/70 backdrop-blur-[3px]"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.3, ease: NUANCE_EASE }}
            className="relative z-10 w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#FAF9F5] border border-[#C6C6C6] shadow-[0_32px_80px_rgba(0,0,0,0.38)]"
            data-lenis-prevent
          >
            <div className="sticky top-0 z-20 flex items-center justify-between px-6 py-4 bg-[#FAF9F5]/95 backdrop-blur-sm border-b border-[#C6C6C6]">
              <div className="flex items-center gap-3">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#EA6C11]">
                  {project.index}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#5D5F5F]">
                  {project.categoryLabel}
                </span>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6C6C6] text-[#0F1112] hover:bg-[#141414] hover:text-[#FAF9F5] transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="border-b border-[#C6C6C6] bg-[#ECE9E0]">
              {project.previewType === "udaan-schematic" ? (
                <UdaanSchematicPreview />
              ) : (
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.imageAlt || project.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              )}
            </div>

            <div className="p-6 sm:p-8 space-y-6">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-editorial text-[2rem] sm:text-[2.45rem] leading-tight text-[#0F1112]"
                >
                  {project.title}
                </h3>
                <p className="mt-1 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#5D5F5F]">
                  {project.subtitle}
                </p>
                <p className="mt-4 text-[15px] leading-[1.7] text-[#3A3C39]">
                  {project.description}
                </p>
              </div>

              <div className="pt-5 border-t border-[#E2E2E2]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5D5F5F] mb-3.5">
                  All Key Features
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {project.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-[14px] text-[#2F3131]"
                    >
                      <Check className="w-4 h-4 text-[#EA6C11] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-5 border-t border-[#E2E2E2]">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#5D5F5F] mb-3">
                  Technology Stack
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-full bg-[#F4F3EE] border border-[#C6C6C6] text-[12px] font-semibold text-[#2F3131]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-5 py-2.5 bg-[#141414] text-[#FAF9F5] text-[12px] font-semibold uppercase tracking-[0.08em] hover:bg-[#EA6C11] transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    View Repository
                    <DualArrow className="w-3.5 h-3.5" />
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#C6C6C6] text-[#0F1112] text-[12px] font-semibold uppercase tracking-[0.08em] hover:border-[#0F1112] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="ml-auto text-[12px] font-semibold uppercase tracking-[0.08em] text-[#5D5F5F] hover:text-[#0F1112]"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  // Top 4 showcase projects in the Nuance Sticky-Stacked Deck
  const stickyDeckProjects = PROJECTS.slice(0, 4);
  // Additional verified web project (Blood Bank System)
  const additionalWeb = PROJECTS.slice(4);

  return (
    <section
      id="projects"
      className="relative bg-[#FAF9F5] paper-grain border-b border-[#C6C6C6]"
      style={{ overflowX: "clip" }}
    >
      {/* Centered Editorial Heading (matching Nuance Selected Works) */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 pt-20 sm:pt-28 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: NUANCE_EASE }}
          className="inline-flex items-center gap-3 mb-5"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#EA6C11]">
            03
          </span>
          <span className="w-8 h-[1px] bg-[#C6C6C6]" />
          <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D5F5F]">
            Selected Works
          </span>
        </motion.div>

        <h2 className="font-editorial text-[2.5rem] sm:text-[3.5rem] lg:text-[4.1rem] leading-[1.04] tracking-[-0.025em] text-[#0F1112]">
          <BlurTextReveal
            mode="word"
            inView
            text="Projects built for"
            className="inline"
          />{" "}
          <BlurTextReveal
            mode="word"
            inView
            delay={0.22}
            text="real-world use."
            className="inline italic text-[#EA6C11]"
          />
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55, delay: 0.16, ease: NUANCE_EASE }}
          className="mt-4 text-[14.5px] sm:text-[15.5px] text-[#454747] max-w-xl mx-auto"
        >
          Scroll through the stacked showcase — click any project to inspect its
          full architecture, features, and source repository.
        </motion.p>
      </div>

      {/* NUANCE STICKY-STACKED DECK WITH CROSSING DIAGONAL RIBBONS */}
      <div className="relative" style={{ overflowX: "clip" }}>
        {stickyDeckProjects.map((project, index) => (
          <StickyProjectCard
            key={project.id}
            project={project}
            index={index}
            isDesktop={isDesktop}
            onSelect={setSelectedProject}
          />
        ))}
      </div>

      {/* Additional Verified Projects & Android Applications */}
      <div className="relative z-20 bg-[#FAF9F5] border-t border-[#C6C6C6] py-20 sm:py-24">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16 space-y-16">
          {/* Additional Web Archive */}
          {additionalWeb.length > 0 && (
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
                <h3 className="font-editorial text-[1.95rem] sm:text-[2.25rem] text-[#0F1112]">
                  More Web Engineering
                </h3>
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D5F5F]">
                  Additional Archive
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {additionalWeb.map((project, idx) => (
                  <motion.article
                    key={project.id}
                    initial={{ opacity: 0.001, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 0.55, delay: idx * 0.08, ease: NUANCE_EASE }}
                    onClick={() => setSelectedProject(project)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedProject(project);
                      }
                    }}
                    className="group bg-[#FFFFFF] border border-[#C6C6C6] flex flex-col justify-between cursor-pointer transition-colors duration-300 hover:border-[#5D5F5F]"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#ECE9E0] border-b border-[#C6C6C6]">
                        <img
                          src={project.image}
                          alt={project.imageAlt || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="p-6">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#EA6C11]">
                            {project.categoryLabel}
                          </p>
                          {project.year && (
                            <span className="font-mono text-[10px] text-[#5D5F5F] px-2 py-0.5 bg-[#F4F3EE] border border-[#E2E2E2]">
                              {project.year}
                            </span>
                          )}
                        </div>
                        <h4 className="mt-2 font-editorial text-[1.7rem] leading-tight text-[#0F1112]">
                          {project.title}
                        </h4>
                        <p className="mt-2 text-[13.5px] leading-[1.6] text-[#454747]">
                          {project.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 border-t border-[#E2E2E2] flex items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-full bg-[#F4F3EE] text-[10.5px] font-semibold text-[#2F3131]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFEEE6] border border-[#C6C6C6] text-[#0F1112] group-hover:bg-[#141414] group-hover:text-[#FAF9F5] transition-colors shrink-0">
                        <DualArrow className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          )}

          {/* Android & Mobile Applications */}
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
              <div className="flex items-center gap-3">
                <Smartphone className="w-5 h-5 text-[#EA6C11]" />
                <h3 className="font-editorial text-[1.95rem] sm:text-[2.25rem] text-[#0F1112]">
                  Android &amp; Mobile Applications
                </h3>
              </div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#5D5F5F]">
                Java · XML · Flutter · Firebase
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {MOBILE_PROJECTS.map((app, idx) => (
                <motion.article
                  key={app.id}
                  initial={{ opacity: 0.001, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: idx * 0.06, ease: NUANCE_EASE }}
                  onClick={() => setSelectedProject(app)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setSelectedProject(app);
                    }
                  }}
                  className="group bg-[#FFFFFF] border border-[#C6C6C6] flex flex-col cursor-pointer transition-colors duration-300 hover:border-[#5D5F5F]"
                >
                  <div className="aspect-[16/9] w-full overflow-hidden bg-[#141414] border-b border-[#C6C6C6]">
                    <img
                      src={app.image}
                      alt={app.imageAlt || app.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <p className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-[#EA6C11]">
                        {app.categoryLabel}
                      </p>
                      <h4 className="mt-1.5 font-editorial text-[1.45rem] leading-tight text-[#0F1112]">
                        {app.title}
                      </h4>
                      <p className="mt-1 text-[12.5px] text-[#5D5F5F]">
                        {app.subtitle}
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {app.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 bg-[#F4F3EE] text-[10px] font-semibold text-[#2F3131]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Centered Dark GitHub CTA matching Nuance "More Case Studies" */}
          <div className="pt-4 flex justify-center">
            <a
              href="https://github.com/Surajgholase"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 px-8 py-4 bg-[#141414] text-[#FAF9F5] text-[13px] font-semibold uppercase tracking-[0.1em] transition-colors duration-200 hover:bg-[#EA6C11]"
            >
              <Github className="w-4 h-4" />
              <span>More Projects on GitHub</span>
              <DualArrow className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
