"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION, EXPERIENCES } from "@/lib/portfolio-data";
import { BlurTextReveal, NUANCE_EASE } from "./motion-primitives";

export function Experience() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="experience"
      className="relative bg-[#141414] paper-grain paper-grain-dark text-[#F6F4EE] border-b border-[#2E2E2B] py-20 sm:py-28 lg:py-32"
    >
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 xl:px-16">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 border-b border-[#2E2E2B]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-5"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E07A43]">
                02
              </span>
              <span className="w-8 h-[1px] bg-[#2E2E2B]" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8C897F]">
                Experience &amp; Education
              </span>
            </motion.div>

            <h2 className="font-editorial text-[2.45rem] sm:text-[3.3rem] lg:text-[3.8rem] leading-[1.05] tracking-[-0.025em] text-[#F6F4EE]">
              <BlurTextReveal mode="word" inView text="Professional" className="inline" />{" "}
              <BlurTextReveal
                mode="word"
                inView
                delay={0.18}
                text="experience."
                className="inline italic text-[#FF8D4A]"
              />
            </h2>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[14px] sm:text-[15px] leading-[1.65] text-[#A8A49A] max-w-md"
          >
            Hands-on internship experience shipping full-stack web modules,
            RESTful backend services, and real-time Android applications inside
            Agile teams.
          </motion.p>
        </div>

        {/* Editorial Timeline */}
        <div ref={timelineRef} className="relative mt-14 sm:mt-16">
          {/* Animated Timeline Rail (desktop left rail) */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-[15px] top-3 bottom-3 w-[1px] bg-[#2E2E2B]"
          >
            <motion.div
              style={{ scaleY: lineScaleY, transformOrigin: "top" }}
              className="w-full h-full bg-[#C85A1E]"
            />
          </div>

          <div className="space-y-10 sm:space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <motion.article
                key={`${exp.company}-${exp.index}`}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{
                  duration: 0.7,
                  delay: idx * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative md:pl-14"
              >
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`hidden md:flex absolute left-0 top-7 h-8 w-8 items-center justify-center rounded-full border text-[10px] font-mono ${
                    exp.status
                      ? "bg-[#141414] border-[#C85A1E] text-[#E07A43]"
                      : "bg-[#141414] border-[#3A3A36] text-[#A8A49A]"
                  }`}
                >
                  {exp.index}
                </span>

                {/* Editorial Card */}
                <div className="bg-[#1C1C1A] border border-[#2E2E2B] transition-colors duration-300 hover:border-[#4A4943]">
                  {/* Top Header Band */}
                  <div className="p-6 sm:p-8 lg:p-10 border-b border-[#2E2E2B] flex flex-col lg:flex-row lg:items-start justify-between gap-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-3">
                        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A43]">
                          Experience {exp.index}
                        </span>
                        {exp.status && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#1E9E52]/15 border border-[#1E9E52]/35 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#53E255]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#53E255]" />
                            {exp.status}
                          </span>
                        )}
                      </div>

                      <h3 className="font-editorial text-[2rem] sm:text-[2.4rem] leading-[1.1] text-[#F6F4EE]">
                        {exp.role}
                      </h3>
                      <p className="mt-2 text-[16px] font-semibold text-[#D6D3C9]">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex flex-col sm:flex-row lg:flex-col items-start sm:items-center lg:items-end gap-2 sm:gap-5 lg:gap-2 text-[12px] text-[#A8A49A] shrink-0">
                      <span className="inline-flex items-center gap-2 font-mono tracking-[0.06em] px-3 py-1.5 bg-[#141414] border border-[#2E2E2B] text-[#E6E3DA]">
                        <Calendar className="w-3.5 h-3.5 text-[#E07A43]" />
                        {exp.period}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#8C897F]" />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  {/* Body: Highlights + Achievement Metrics */}
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    <div className="lg:col-span-8 p-6 sm:p-8 lg:p-10 lg:border-r border-[#2E2E2B]">
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#8C897F] mb-5">
                        Key Responsibilities &amp; Impact
                      </p>
                      <ul className="space-y-4">
                        {exp.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-3.5 text-[14px] sm:text-[15px] leading-[1.68] text-[#D0CDC3]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[#C85A1E] shrink-0"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Technology tags */}
                      <div className="mt-8 flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 text-[11px] font-medium tracking-[0.03em] bg-[#141414] border border-[#2E2E2B] text-[#C2BFB6]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right Achievement Highlights */}
                    <div className="lg:col-span-4 border-t lg:border-t-0 border-[#2E2E2B] grid grid-cols-3 lg:grid-cols-1 divide-x lg:divide-x-0 lg:divide-y divide-[#2E2E2B] bg-[#181816]">
                      {exp.metrics.map((metric) => (
                        <div
                          key={metric.label}
                          className="p-5 sm:p-6 lg:p-8 flex flex-col justify-center"
                        >
                          <p className="font-editorial text-[2rem] sm:text-[2.5rem] leading-none text-[#F6F4EE]">
                            {metric.value}
                          </p>
                          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#8C897F]">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Education Sub-section inside the dark editorial band */}
        <div
          id="education"
          className="mt-20 sm:mt-24 pt-16 border-t border-[#2E2E2B]"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#E07A43] mb-3 inline-flex items-center gap-2">
                <GraduationCap className="w-4 h-4" />
                Academic Background
              </p>
              <h3 className="font-editorial text-[2rem] sm:text-[2.5rem] leading-tight text-[#F6F4EE]">
                Education
              </h3>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border border-[#2E2E2B] bg-[#1C1C1A]">
            {EDUCATION.map((edu, idx) => (
              <motion.div
                key={edu.degree}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, delay: idx * 0.08 }}
                className={`p-7 sm:p-9 flex flex-col justify-between gap-6 transition-colors hover:bg-[#22221F] ${
                  idx === 0 ? "border-b md:border-b-0 md:border-r border-[#2E2E2B]" : ""
                }`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-[11px] text-[#E07A43]">
                    {edu.index}
                  </span>
                  <span className="font-mono text-[11px] tracking-[0.06em] px-2.5 py-1 bg-[#141414] border border-[#2E2E2B] text-[#C2BFB6]">
                    {edu.period}
                  </span>
                </div>

                <div>
                  <h4 className="font-editorial text-[1.55rem] sm:text-[1.8rem] leading-[1.2] text-[#F6F4EE]">
                    {edu.degree}
                  </h4>
                  <p className="mt-2 text-[14px] text-[#A8A49A]">
                    {edu.institution}
                  </p>
                </div>

                <div className="pt-5 border-t border-[#2E2E2B] flex items-baseline justify-between gap-4">
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#8C897F]">
                    {edu.scoreLabel}
                  </span>
                  <span className="font-editorial text-[1.75rem] leading-none text-[#E07A43]">
                    {edu.score}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
