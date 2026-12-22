"use client";

import { MotionConfig, motion, useScroll, useSpring } from "framer-motion";
import { LenisProvider } from "@/components/lenis-provider";
import { Navigation } from "@/components/navigation";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Experience } from "@/components/experience";
import { Projects } from "@/components/projects";
import { Skills } from "@/components/skills";
import { Process } from "@/components/process";
import { FaqSection } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: "left" }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#C85A1E] z-[60] pointer-events-none"
    />
  );
}

export default function PortfolioPage() {
  return (
    <MotionConfig reducedMotion="user">
      <LenisProvider>
        <ScrollProgressRail />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#141414] focus:text-[#FAF9F5] focus:rounded-md focus:text-sm focus:font-semibold"
        >
          Skip to main content
        </a>
        <Navigation />
        <main id="main-content" className="bg-[#FAF9F5]">
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Process />
          <FaqSection />
          <Contact />
        </main>
        <Footer />
      </LenisProvider>
    </MotionConfig>
  );
}
