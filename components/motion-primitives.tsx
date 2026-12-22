"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/**
 * Shared Nuance easing curves & timings derived from live DOM inspection.
 */
export const NUANCE_EASE = [0.22, 1, 0.36, 1] as const;
export const NUANCE_SPRING = { stiffness: 360, damping: 24, mass: 0.9 } as const;

/**
 * Per-character or per-word blur + translateY reveal matching Nuance hero & section headings.
 * Animates opacity: 0.001 -> 1, filter: blur(10px) -> blur(0px), translateY -> 0.
 */
export function BlurTextReveal({
  text,
  as = "span",
  mode = "word",
  className = "",
  delay = 0,
  stagger,
  duration = 0.55,
  inView = false,
}: {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  mode?: "char" | "word";
  className?: string;
  delay?: number;
  stagger?: number;
  duration?: number;
  inView?: boolean;
}) {
  const prefersReduced = useReducedMotion();
  const Tag = as;
  const effectiveStagger = stagger ?? (mode === "char" ? 0.024 : 0.055);
  const tokens =
    mode === "char" ? Array.from(text) : text.split(" ");

  if (prefersReduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className} aria-label={text}>
      {tokens.map((token, idx) => {
        const display =
          mode === "char"
            ? token === " "
              ? "\u00A0"
              : token
            : token;
        const motionProps = inView
          ? {
              initial: { opacity: 0.001, filter: "blur(8px)", y: 12 },
              whileInView: { opacity: 1, filter: "blur(0px)", y: 0 },
              viewport: { once: true, margin: "-60px" },
            }
          : {
              initial: { opacity: 0.001, filter: "blur(10px)", y: 12 },
              animate: { opacity: 1, filter: "blur(0px)", y: 0 },
            };

        return (
          <motion.span
            key={`${token}-${idx}`}
            aria-hidden="true"
            className="inline-block will-change-[transform,opacity,filter]"
            transition={{
              duration,
              delay: delay + idx * effectiveStagger,
              ease: NUANCE_EASE,
            }}
            {...motionProps}
          >
            {display}
            {mode === "word" && idx < tokens.length - 1 ? "\u00A0" : ""}
          </motion.span>
        );
      })}
    </Tag>
  );
}

/**
 * Exact Nuance hero typewriter cycle:
 * - Typing speed: ~80 ms/char
 * - Hold on full word: ~1090 ms
 * - Deleting speed: ~53 ms/char
 * - Empty pause: ~1000 ms
 * - Cursor blink: 1s step-end
 * - Color pair switches per word (Terracotta / Cobalt / Emerald)
 */
export interface TypewriterWord {
  word: string;
  color: string;
  cursorColor: string;
}

const DEFAULT_HERO_WORDS: TypewriterWord[] = [
  { word: "Scale", color: "#EA6C11", cursorColor: "#FF8D4A" },
  { word: "Work", color: "#1C6FFA", cursorColor: "#598CFF" },
  { word: "Last", color: "#00A825", cursorColor: "#31C53C" },
];

export function TypewriterCycle({
  words = DEFAULT_HERO_WORDS,
  className = "",
}: {
  words?: TypewriterWord[];
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [wordIndex, setWordIndex] = useState(0);
  const [displayed, setDisplayed] = useState(words[0].word);
  const [phase, setPhase] = useState<"holding" | "deleting" | "paused" | "typing">("holding");

  useEffect(() => {
    if (prefersReduced) return;

    const current = words[wordIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (phase === "holding") {
      timeout = setTimeout(() => setPhase("deleting"), 1090);
    } else if (phase === "deleting") {
      if (displayed.length > 0) {
        timeout = setTimeout(() => {
          setDisplayed(current.word.slice(0, displayed.length - 1));
        }, 53);
      } else {
        setPhase("paused");
      }
    } else if (phase === "paused") {
      timeout = setTimeout(() => {
        setWordIndex((prev) => (prev + 1) % words.length);
        setPhase("typing");
      }, 1000);
    } else if (phase === "typing") {
      if (displayed.length < current.word.length) {
        timeout = setTimeout(() => {
          setDisplayed(current.word.slice(0, displayed.length + 1));
        }, 80);
      } else {
        setPhase("holding");
      }
    }

    return () => clearTimeout(timeout);
  }, [displayed, phase, wordIndex, words, prefersReduced]);

  const active = words[wordIndex];

  if (prefersReduced) {
    return (
      <span className={className} style={{ color: active.color }}>
        {active.word}.
      </span>
    );
  }

  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span
        className="italic transition-colors duration-150"
        style={{ color: active.color }}
      >
        {displayed || "\u200B"}
      </span>
      <span
        aria-hidden="true"
        className="inline-block w-[3px] h-[0.78em] ml-1 translate-y-[0.06em] animate-tw-blink"
        style={{ backgroundColor: active.cursorColor }}
      />
    </span>
  );
}

/**
 * Dynamic count-up stat matching Nuance's ~2.0s hero & bento counters.
 */
export function CountUpStat({
  target,
  suffix = "+",
  duration = 2000,
  start = 0,
  className = "",
  accentColor = "#EA6C11",
  triggerOnView = true,
}: {
  target: number;
  suffix?: string;
  duration?: number;
  start?: number;
  className?: string;
  accentColor?: string;
  triggerOnView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : start);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    if (triggerOnView && !inView) return;

    let rafId = 0;
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Smooth cubic ease-out matching Nuance's measured 1→3→4 / 1→13→25 pacing
      const eased = 1 - Math.pow(1 - progress, 2.2);
      setValue(Math.round(start + (target - start) * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [target, start, duration, inView, triggerOnView, prefersReduced]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {value}
      {suffix && <span style={{ color: accentColor }}>{suffix}</span>}
    </span>
  );
}

/**
 * Exact Nuance Dual-Arrow diagonal swap inside overflow-hidden box.
 * Triggers cleanly on parent `.group` hover.
 */
export function DualArrow({
  className = "w-4 h-4",
  strokeWidth = 2,
}: {
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex overflow-hidden shrink-0 ${className}`}
    >
      <ArrowUpRight
        strokeWidth={strokeWidth}
        className="w-full h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[130%] group-hover:-translate-y-[130%]"
      />
      <ArrowUpRight
        strokeWidth={strokeWidth}
        className="absolute inset-0 w-full h-full -translate-x-[130%] translate-y-[130%] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:translate-y-0"
      />
    </span>
  );
}

/**
 * Exact Nuance Footer Rotating Verb ("elevate" -> "design" -> "shape") adapted
 * to Software Engineering ("build" -> "engineer" -> "ship").
 * Vertical ±50px slide paired with Gaussian blur (~3px mid-transition -> 0px).
 * Cadence: ~1000ms / ~1000ms / ~2000ms (~4.0s full cycle).
 */
const FOOTER_VERB_SCHEDULE = [
  { word: "build", holdMs: 1100 },
  { word: "engineer", holdMs: 1100 },
  { word: "ship", holdMs: 1950 },
] as const;

export function RotatingFooterVerb({
  verbs = FOOTER_VERB_SCHEDULE,
  className = "",
}: {
  verbs?: ReadonlyArray<{ word: string; holdMs: number }>;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (prefersReduced) return;
    const timer = setTimeout(() => {
      setIndex((prev) => (prev + 1) % verbs.length);
    }, verbs[index].holdMs);
    return () => clearTimeout(timer);
  }, [index, verbs, prefersReduced]);

  if (prefersReduced) {
    return <span className={className}>{verbs[0].word}</span>;
  }

  const activeWord = verbs[index].word;

  return (
    <span className="relative inline-block overflow-hidden align-bottom h-[1.18em] leading-[1.12] pr-2 min-w-[200px] sm:min-w-[260px]">
      <AnimatePresence initial={false} mode="sync">
        <motion.span
          key={activeWord}
          initial={{ y: "90%", opacity: 0, filter: "blur(3px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-90%", opacity: 0, filter: "blur(3px)" }}
          transition={{ duration: 0.36, ease: NUANCE_EASE }}
          className={`absolute left-0 top-0 whitespace-nowrap will-change-[transform,opacity,filter] ${className}`}
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Exact Nuance Dark Expertise Card with rotating 0→360deg gradient border on hover
 * (#FF8D4A -> #AAABAB -> #F4BF00).
 */
export function SpinningBorderCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`group relative rounded-[2px] p-[1px] overflow-hidden ${className}`}>
      {/* Rest border */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#2E2E2B] transition-opacity duration-300 group-hover:opacity-0"
      />
      {/* Rotating conic highlight border on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[100%] opacity-0 transition-opacity duration-500 group-hover:opacity-100 animate-spin-slow"
        style={{
          background:
            "conic-gradient(from 0deg, #FF8D4A 0deg, #AAABAB 120deg, #F4BF00 220deg, rgba(255,141,74,0.15) 300deg, #FF8D4A 360deg)",
        }}
      />
      <div className="relative z-10 h-full w-full bg-[#1A1C1C] transition-colors duration-300 group-hover:bg-[#1E1F1D]">
        {children}
      </div>
    </div>
  );
}
