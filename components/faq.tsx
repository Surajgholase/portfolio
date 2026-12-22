"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/lib/portfolio-data";
import { BlurTextReveal, NUANCE_EASE, NUANCE_SPRING } from "./motion-primitives";

/**
 * Nuance-matched Multi-Open Spring FAQ Accordion:
 * - Opening one item leaves others open
 * - Background tint transitions #FAF9F5 -> #F4F3EE
 * - Plus icon rotates 0deg -> 45deg via spring physics with overshoot
 */
export function FaqSection() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  return (
    <section
      id="faq"
      className="relative bg-[#FAF9F5] paper-grain border-b border-[#C6C6C6] py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column Heading */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.45, ease: NUANCE_EASE }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#EA6C11]">
                06
              </span>
              <span className="w-8 h-[1px] bg-[#C6C6C6]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5D5F5F]">
                FAQ
              </span>
            </motion.div>

            <BlurTextReveal
              as="h2"
              mode="word"
              inView
              text="Common questions, clearly answered."
              className="font-editorial text-[2.3rem] sm:text-[3rem] leading-[1.06] tracking-[-0.025em] text-[#0F1112]"
            />

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: 0.15, ease: NUANCE_EASE }}
              className="mt-4 text-[14px] sm:text-[15px] leading-[1.65] text-[#454747]"
            >
              Quick context for recruiters, engineering managers, and founders
              before reaching out.
            </motion.p>
          </div>

          {/* Right Joined 1px Hairline Multi-Open Accordion */}
          <div className="lg:col-span-8 border border-[#C6C6C6] divide-y divide-[#C6C6C6]">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndices.includes(idx);
              return (
                <div
                  key={item.question}
                  className="transition-colors duration-300"
                  style={{
                    backgroundColor: isOpen ? "#F4F3EE" : "#FAF9F5",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => toggleIndex(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full px-6 sm:px-8 py-6 flex items-center justify-between gap-6 text-left group cursor-pointer focus-visible:outline-2 focus-visible:outline-[#EA6C11] focus-visible:outline-offset-[-2px]"
                  >
                    <span className="font-editorial text-[1.35rem] sm:text-[1.55rem] leading-[1.25] text-[#0F1112] group-hover:text-[#EA6C11] transition-colors">
                      {item.question}
                    </span>

                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ type: "spring", ...NUANCE_SPRING }}
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#C6C6C6] text-[#141414] shrink-0 group-hover:border-[#EA6C11] group-hover:text-[#EA6C11] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`faq-panel-${idx}`}
                        role="region"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.34, ease: NUANCE_EASE },
                          opacity: { duration: 0.24, delay: 0.05 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 sm:px-8 pb-6 pr-12 sm:pr-16 text-[14.5px] leading-[1.7] text-[#454747]">
                          {item.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
