"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

const stats = [
  { value: "03+", label: "Years Experience" },
  { value: "15+", label: "Projects Built" },
  { value: "20+", label: "Skills Gained" },
];

export function About() {
  return (
    <section id="about" className="py-32 px-8 lg:px-12 bg-[#F2F2EB] text-black overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          {/* Left: Oversized Title */}
          <div className="lg:col-span-12 mb-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 mb-6"
            >
              <div className="h-[2px] w-12 bg-[#7D8161]" />
              <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Biography</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-[12vw] lg:text-[8vw] font-black tracking-tighter leading-[0.85] uppercase font-serif"
            >
              Mastering the <br />
              <span className="text-[#7D8161]">Digital Craft</span>
            </motion.h2>
          </div>

          {/* Bottom Grid */}
          <div className="lg:col-span-5 space-y-8">
            <motion.p 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="text-2xl lg:text-3xl font-bold tracking-tight leading-tight text-neutral-800"
            >
              I bridge complex backend systems with intuitive user interfaces, delivering seamless full-stack and AI-powered experiences.
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <a 
                href="/Janba_Gholase_.pdf" 
                download
                className="inline-flex items-center gap-3 px-10 py-5 bg-black text-white rounded-full font-black text-xs uppercase tracking-widest hover:bg-[#7D8161] hover:scale-105 transition-all group"
              >
                Download Resume
                <Download className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
              </a>
            </motion.div>
          </div>

          <div className="lg:col-span-7 space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex flex-col gap-8"
            >
              <p className="text-xl text-neutral-600 font-medium leading-relaxed max-w-2xl">
             As a Full-Stack Developer and AI Engineer, I turn complex ideas into clean, efficient, and intelligent software—from backend logic to AI-driven features.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 pt-12 border-t border-black/5">
                {stats.map((stat, index) => (
                  <div key={stat.label} className="space-y-4">
                    <p className="text-5xl font-black tracking-tighter text-black">{stat.value}</p>
                    <div className="flex flex-col gap-1">
                      <p className="text-[9px] uppercase font-black tracking-[0.2em] text-[#7D8161]">{stat.label}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
