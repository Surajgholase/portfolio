"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { PROCESS_STEPS } from "@/lib/portfolio-data";
import { BlurTextReveal, NUANCE_EASE } from "./motion-primitives";

/**
 * Exact Nuance Auto-Cycling 5-Step Process Stepper:
 * - Auto-cycles Step 1 -> Step 5 (2.5s per step, looping)
 * - Animated emerald progress line (#008B1D over #A9C1AA)
 * - Completed & active steps display #00A825 check badges
 * - Clicking or hovering any step jumps directly to it
 */
export function Process() {
  const prefersReduced = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReduced || paused) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % PROCESS_STEPS.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [prefersReduced, paused]);

  const progressPct =
    (activeStep / Math.max(PROCESS_STEPS.length - 1, 1)) * 100;

  return (
    <section
      id="process"
      className="relative bg-[#FAF9F5] paper-grain border-b border-[#C6C6C6] py-20 sm:py-28 lg:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, ease: NUANCE_EASE }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#EA6C11]">
                05
              </span>
              <span className="w-8 h-[1px] bg-[#C6C6C6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D5F5F]">
                Engineering Process
              </span>
            </motion.div>

            <h2 className="font-editorial text-[2.45rem] sm:text-[3.3rem] lg:text-[3.8rem] leading-[1.05] tracking-[-0.025em] text-[#0F1112]">
              <BlurTextReveal mode="word" inView text="From concept to" className="inline" />{" "}
              <BlurTextReveal
                mode="word"
                inView
                delay={0.2}
                text="execution."
                className="inline italic text-[#EA6C11]"
              />
            </h2>
          </div>

          <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#454747] max-w-md">
            A repeatable five-stage engineering workflow. Select any stage below
            to inspect it—hovering pauses the automatic sequence.
          </p>
        </div>

        {/* Auto-Cycling Green Progress Stepper */}
        <div className="relative">
          {/* Desktop #A9C1AA Track + Animated #008B1D Progress Bar */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-[21px] left-[22px] right-[22px] h-[2px] bg-[#A9C1AA]"
          >
            <motion.div
              animate={{ width: `${progressPct}%` }}
              transition={{ duration: 0.55, ease: NUANCE_EASE }}
              className="h-full bg-[#008B1D]"
            />
          </div>

          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-5">
            {PROCESS_STEPS.map((step, idx) => {
              const isCompleted = idx < activeStep;
              const isActive = idx === activeStep;
              return (
                <motion.li
                  key={step.number}
                  initial={{ opacity: 0.001, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{
                    duration: 0.5,
                    delay: idx * 0.07,
                    ease: NUANCE_EASE,
                  }}
                  className="relative flex flex-col"
                >
                  {/* Step Node */}
                  <div className="relative z-10 flex items-center gap-3 mb-6">
                    <button
                      type="button"
                      onClick={() => setActiveStep(idx)}
                      aria-label={`Inspect step ${step.number}: ${step.title}`}
                      aria-pressed={isActive}
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-full border font-mono text-[12px] font-medium transition-all duration-300 cursor-pointer ${
                        isActive
                          ? "bg-[#00A825] border-[#00A825] text-white scale-105 shadow-[0_0_0_6px_rgba(184,255,181,0.7)]"
                          : isCompleted
                          ? "bg-[#00A825] border-[#00A825] text-white"
                          : "bg-[#FAF9F5] border-[#C6C6C6] text-[#5D5F5F] hover:border-[#141414] hover:text-[#141414]"
                      }`}
                    >
                      {isCompleted || isActive ? (
                        <Check className="w-4 h-4" strokeWidth={2.5} />
                      ) : (
                        step.number
                      )}
                    </button>
                    <span className="lg:hidden h-[2px] flex-1 bg-[#A9C1AA]/50" />
                  </div>

                  {/* Step Card */}
                  <button
                    type="button"
                    onClick={() => setActiveStep(idx)}
                    className={`flex-1 text-left border p-6 transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "bg-[#FFFFFF] border-[#141414] shadow-[0_14px_30px_rgba(15,17,18,0.06)]"
                        : "bg-[#FAF9F5] border-[#C6C6C6] hover:bg-[#F4F3EE] hover:border-[#5D5F5F]"
                    }`}
                  >
                    <p
                      className={`font-mono text-[10px] uppercase tracking-[0.2em] mb-2 transition-colors ${
                        isActive ? "text-[#008B1D]" : "text-[#5D5F5F]"
                      }`}
                    >
                      Step {step.number}
                    </p>
                    <h3
                      className={`font-editorial text-[1.75rem] leading-tight transition-colors ${
                        isActive ? "text-[#0F1112]" : "text-[#5D5F5F]"
                      }`}
                    >
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[13.5px] leading-[1.65] text-[#454747]">
                      {step.description}
                    </p>
                  </button>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
