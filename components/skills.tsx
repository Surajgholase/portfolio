"use client";

import { motion } from "framer-motion";
import { Smartphone, Globe, Brain, ArrowUpRight } from "lucide-react";

const domains = [
  {
    title: "Android Development",
    description: "Specializing in the Android ecosystem to create fluid, native experiences that users love.",
    icon: <Smartphone className="w-8 h-8 text-[#7D8161]" />,
    skills: ["Java", "Kotlin", "Jetpack Compose", "Retrofit", "Material 3"],
    color: "bg-sage-light/10"
  },
  {
    title: "Web Engineering",
    description: "Architecting high-performance web applications with a focus on speed, SEO, and accessibility.",
    icon: <Globe className="w-8 h-8 text-[#7D8161]" />,
    skills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "App Router"],
    color: "bg-blue-50/50"
  },
  {
    title: "AI Integration",
    description: "Building the next generation of software by integrating LLMs and intelligent automation.",
    icon: <Brain className="w-8 h-8 text-[#7D8161]" />,
    skills: ["OpenAI", "Hugging Face", "NLP", "Prompt Engineering", "Voice AI"],
    color: "bg-purple-50/50"
  },
];

export function Skills() {
  return (
    <section id="services" className="py-32 px-8 lg:px-12 bg-[#F2F2EB] text-black border-t border-black/5">
      <div className="max-w-7xl mx-auto space-y-24">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <div className="h-[2px] w-12 bg-[#7D8161]" />
              <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Expertise</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-[12vw] lg:text-[8vw] font-black tracking-tighter leading-[0.85] uppercase font-serif"
            >
              Domain <br />
              <span className="text-[#7D8161]">Expertise</span>
            </motion.h2>
          </div>
        </div>

        {/* Domains Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {domains.map((domain, index) => (
            <motion.div 
              key={domain.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group relative p-10 rounded-[3rem] bg-white border border-neutral-200/50 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 overflow-hidden"
            >
              <div className="relative z-10 space-y-12">
                <div className="flex justify-between items-start">
                  <div className="p-5 rounded-2xl bg-[#7D8161]/5 border border-[#7D8161]/10 group-hover:bg-[#7D8161] group-hover:text-white transition-colors duration-500">
                    {domain.icon}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-3xl font-black tracking-tight">{domain.title}</h3>
                  <p className="text-neutral-500 font-medium leading-relaxed">
                    {domain.description}
                  </p>
                </div>

                <div className="pt-8 border-t border-neutral-100">
                  <p className="text-[10px] uppercase font-black tracking-widest text-[#7D8161] mb-6">Expertise Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {domain.skills.map((skill) => (
                      <span 
                        key={skill} 
                        className="px-5 py-2 rounded-xl bg-neutral-50 border border-neutral-100 text-[10px] font-black uppercase tracking-widest text-neutral-400 group-hover:border-[#7D8161]/20 group-hover:text-[#7D8161] transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


