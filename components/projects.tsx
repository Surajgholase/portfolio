"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Monitor, Smartphone, Laptop, Code2, Cpu, Database } from "lucide-react";

const recentWork = [
  {
    title: "TalkingBuddy",
    category: "Mobile App",
    image: "/chatboat1.jpg",
    tags: ["Kotlin", "OpenAI", "Firebase"]
  },
  {
    title: "Earthquake Visualizer",
    category: "Web App",
    image: "/earthquake-visualizer-interface.png",
    tags: ["React", "D3.js", "API"]
  },
  {
    title: "E-Commerce",
    category: "Web App",
    image: "/ecommerce.png",
    tags: ["Next.js", "Stripe", "Prisma"]
  }
];

const technicalSkills = [
  { 
    category: "Programming", 
    icon: <Code2 className="w-5 h-5" />,
    skills: ["Java", "Kotlin", "JavaScript", "C++", "Python", "TypeScript"] 
  },
  { 
    category: "Frameworks & UI", 
    icon: <Cpu className="w-5 h-5" />,
    skills: ["React", "Next.js", "Jetpack Compose", "Tailwind CSS", "Bootstrap 5"] 
  },
  { 
    category: "Data & Architecture", 
    icon: <Database className="w-5 h-5" />,
    skills: ["PHP", "MySQL", "Node.js", "REST APIs", "Retrofit", "Prisma"] 
  }
];

export function Projects() {
  return (
    <div id="projects" className="bg-[#F2F2EB] text-black overflow-hidden">
      {/* Recent Work Section */}
      <section className="py-32 px-8 lg:px-12">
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
                <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Portfolio</span>
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-[12vw] lg:text-[8vw] font-black tracking-tighter leading-[0.85] uppercase font-serif"
              >
                Selected <br />
                <span className="text-[#7D8161]">Works</span>
              </motion.h2>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-neutral-500 font-medium max-w-lg pb-4"
            >
              A collection of projects that define my journey—from 
              AI-driven communication tools to complex management systems.
            </motion.p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 pt-12">
            {recentWork.map((project, index) => (
              <motion.div 
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                className="group flex flex-col space-y-8"
              >
                <div className="relative aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-white border border-neutral-200">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-all duration-700" />
                  <div className="absolute top-8 right-8 w-14 h-14 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 -translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl">
                    <ArrowUpRight className="w-6 h-6 text-[#7D8161]" />
                  </div>
                </div>
                
                <div className="space-y-4 px-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#7D8161] mb-1">{project.category}</p>
                      <h3 className="text-3xl font-black tracking-tight group-hover:text-[#7D8161] transition-colors">{project.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white border border-neutral-100 text-neutral-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Showcasing Best Work - Featured */}
      <section className="py-40 px-8 lg:px-12 bg-white rounded-[4rem] mx-4 lg:mx-8 shadow-[0_0_100px_rgba(125,129,97,0.1)] relative overflow-hidden">
        {/* Decorative background element */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#7D8161]/5 rounded-full blur-[100px] pointer-events-none" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-5 space-y-10">
               <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-2"
               >
                 <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Featured Project</span>
                 <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none uppercase">Blood Center <br/> System</h2>
               </motion.div>
               
               <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-xl text-neutral-600 font-medium leading-relaxed"
               >
                 A comprehensive full-stack solution designed to streamline emergency 
                 blood resource management, featuring real-time tracking, 
                 donor management, and inventory analytics.
               </motion.p>
               
               <div className="flex gap-6 py-4">
                  <div className="flex flex-col gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#7D8161]/5 border border-[#7D8161]/10 flex items-center justify-center">
                      <Monitor className="w-6 h-6 text-[#7D8161]" />
                    </div>
                    <span className="text-[9px] uppercase font-black text-center text-neutral-400">Desktop</span>
                  </div>
                  <div className="flex flex-col gap-3">
                    <div className="w-14 h-14 rounded-2xl bg-[#7D8161]/5 border border-[#7D8161]/10 flex items-center justify-center">
                      <Laptop className="w-6 h-6 text-[#7D8161]" />
                    </div>
                    <span className="text-[9px] uppercase font-black text-center text-neutral-400">Responsivity</span>
                  </div>
               </div>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="lg:col-span-7"
            >
               <div className="relative group">
                 <div className="absolute inset-0 bg-[#7D8161]/20 blur-3xl rounded-[3rem] group-hover:bg-[#7D8161]/30 transition-all duration-700" />
                 <img 
                   src="/blood_bank.png" 
                   alt="Best Work" 
                   className="relative rounded-[3rem] shadow-2xl border-4 border-white w-full hover:scale-[1.02] transition-all duration-700" 
                 />
               </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Toolbox / Technical Skills */}
      <section className="py-32 px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-24">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4"
              >
                <div className="h-[2px] w-12 bg-[#7D8161]" />
                <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Capabilities</span>
              </motion.div>
              <h2 className="text-[10vw] lg:text-7xl font-black tracking-tighter leading-[0.85] uppercase font-serif">Technical <br/> Toolbox</h2>
            </div>
            <p className="text-xl text-neutral-500 font-medium max-w-sm">
              The languages and frameworks that power my digital creations.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-20">
            {technicalSkills.map((group, i) => (
              <motion.div 
                key={group.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="space-y-10"
              >
                <div className="flex items-center gap-4">
                   <div className="w-12 h-12 rounded-full border border-black/5 flex items-center justify-center text-[#7D8161]">
                     {group.icon}
                   </div>
                   <h3 className="text-2xl font-black tracking-tight">{group.category}</h3>
                </div>
                
                <div className="flex flex-wrap gap-x-2 gap-y-4">
                   {group.skills.map(skill => (
                     <span key={skill} className="px-6 py-3 rounded-2xl border border-neutral-200 bg-white text-xs font-black uppercase tracking-widest hover:border-[#7D8161] hover:text-[#7D8161] transition-all cursor-default shadow-sm">
                        {skill}
                     </span>
                   ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
