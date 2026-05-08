"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Monitor, Smartphone, Laptop, Code2, Cpu, Database } from "lucide-react";

const webProjects = [
  {
    title: "Chat Portal",
    category: "Web App",
    description: "A real-time chat application allowing users to communicate through public or private channels. Supports instant messaging, user authentication, and a clean conversational UI.",
    image: "/chat-portal.png",
    github: "https://github.com/Surajgholase/Chat-portal",
    tags: ["React", "Socket.io", "Node.js", "MongoDB"]
  },
  {
    title: "AI Classroom",
    category: "AI / Web App",
    description: "An intelligent virtual classroom platform powered by AI. Enables interactive learning sessions, automated content generation, Q&A assistance, and personalized study experiences for students.",
    image: "/ai-classroom.png",
    github: "https://github.com/Surajgholase/Ai-Classroom",
    tags: ["React", "OpenAI API", "Node.js", "MongoDB"]
  },
  {
    title: "Real Estate Website",
    category: "Web App",
    description: "A full-featured property listing platform where users can browse, filter, and inquire about properties. Includes property detail pages, search & filter functionality, and a responsive modern UI.",
    image: "/real-estate.png",
    github: "https://github.com/Surajgholase/Real-Estate-Website",
    tags: ["React", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    title: "Blood Bank Management System",
    category: "Web App",
    description: "A web-based system to manage blood bank operations including donor registration, blood inventory tracking, and request management for hospitals and clinics.",
    image: "/blood_bank.png",
    github: "",
    tags: ["PHP", "MySQL"]
  },
];

const mobileProjects = [
 {
    title: "Talking Buddy",
    category: "Mobile App",
    image: "/1.jpg",
    tags: ["Java","XML", "OpenAI", "Firebase"],
    aspectClass: "aspect-video"
  },
  {
    title: "Capital Guide",
    category: "Mobile App",
    image: "/2.jpg",
    tags: ["Flutter", "Dart"],
    aspectClass: "aspect-video"
  },
  {
    title: "Quick Notes",
    category: "Mobile App",
    image: "/3.jpg",
    tags: ["Java", "XML", "firebase"],
    aspectClass: "aspect-video"
  },
  {
    title: "Chattie",
    category: "Mobile App",
    image: "/4.jpg",
    tags: ["Java", "firebase-firestore","XML"],
    aspectClass: "aspect-video"
  }
];

const ProjectCard = ({ project, index }: { project: any, index: number }) => (
  <motion.div 
    initial={{ opacity: 0, scale: 0.95 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay: index * 0.1 }}
    className="group flex flex-col space-y-8"
  >
    <div className={`relative ${project.aspectClass || 'aspect-video'} rounded-[2.5rem] overflow-hidden bg-white border border-neutral-200`}>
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
        {project.tags.map((tag: string) => (
          <span key={tag} className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white border border-neutral-100 text-neutral-400">
            {tag}
          </span>
        ))}
      </div>
    </div>
  </motion.div>
);

// const technicalSkills = [
//   { 
//     category: "Programming", 
//     icon: <Code2 className="w-5 h-5" />,
//     skills: ["Java", "Java", "JavaScript", "C++", "Python", "TypeScript"] 
//   },
//   { 
//     category: "Frameworks & UI", 
//     icon: <Cpu className="w-5 h-5" />,
//     skills: ["React", "Next.js", "Jetpack Compose", "Tailwind CSS", "Bootstrap 5"] 
//   },
//   { 
//     category: "Data & Architecture", 
//     icon: <Database className="w-5 h-5" />,
//     skills: ["PHP", "MySQL", "Node.js", "REST APIs", "Retrofit", "Prisma"] 
//   }
// ];

export function Projects() {
  return (
    <div id="projects" className="bg-[#F2F2EB] text-black overflow-hidden">
      {/* Web Applications Section */}
      <section className="py-20 px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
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
                className="text-[12vw] lg:text-[8vw] font-black tracking-tighter leading-none py-2 uppercase font-serif"
              >
                Web <br />
                <span className="text-[#7D8161]">Apps</span>
              </motion.h2>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-neutral-500 font-medium max-w-lg pb-4"
            >
              A collection of web platforms that define my journey—from 
              data visualization tools to complex management systems.
            </motion.p>
          </div>

          {/* Web Apps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {webProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Mobile Applications Section */}
      <section className="py-20 px-8 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-16">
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
                className="text-[12vw] lg:text-[8vw] font-black tracking-tighter leading-none py-2 uppercase font-serif"
              >
                Mobile <br />
                <span className="text-[#7D8161]">Apps</span>
              </motion.h2>
            </div>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xl text-neutral-500 font-medium max-w-lg pb-4"
            >
              Innovative mobile experiences crafted for performance, 
              usability, and seamless user engagement.
            </motion.p>
          </div>

          {/* Mobile Apps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {mobileProjects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

{/* Showcasing Best Work - Featured */}
      <section className="py-24 lg:py-32 px-8 lg:px-12 bg-white rounded-[3rem] lg:rounded-[4rem] mx-4 lg:mx-8 shadow-[0_0_100px_rgba(125,129,97,0.1)] relative overflow-hidden mt-10 border border-neutral-100">
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#7D8161]/5 rounded-full blur-[120px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#7D8161]/5 rounded-full blur-[100px] pointer-events-none -translate-x-1/3 translate-y-1/3" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">

            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="order-2 lg:order-1 relative group lg:col-span-7"
            >
              {/* Subtle background glow behind the transparent PNG */}
              <div className="absolute inset-0 bg-[#7D8161]/10 blur-[80px] rounded-full group-hover:bg-[#7D8161]/20 transition-all duration-700 scale-90" />
              <img
                src="/ai-classroom.png"
                alt="AI Classroom Project"
                className="w-full h-auto object-contain transform group-hover:scale-[1.03] transition-transform duration-1000 relative z-10 drop-shadow-2xl"
              />
            </motion.div>

            {/* Right: Text */}
            <div className="space-y-10 order-1 lg:order-2 lg:col-span-5">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-4"
              >
                <div className="flex items-center gap-4">
                  <div className="h-[2px] w-8 bg-[#7D8161]" />
                  <span className="text-[10px] uppercase font-black tracking-[0.4em] text-[#7D8161]">Featured Work</span>
                </div>
                <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none uppercase text-black">
                  AI <br /> Classroom
                </h2>
                <div className="flex flex-wrap gap-2 pt-4">
                  {["React", "OpenAI API", "Node.js", "MongoDB"].map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] uppercase font-black tracking-widest px-4 py-2 rounded-full bg-[#7D8161]/5 border border-[#7D8161]/10 text-[#7D8161]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-lg lg:text-xl text-neutral-600 font-medium leading-relaxed"
              >
                An intelligent virtual classroom platform powered by AI — enabling interactive 
                learning sessions, automated content generation, real-time Q&A assistance, 
                and personalized study experiences for every student.
              </motion.p>

              {/* Feature highlights */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="space-y-4"
              >
                {[
                  { icon: "✦", label: "AI-Powered Q&A Assistant" },
                  { icon: "✦", label: "Automated Content Generation" },
                  { icon: "✦", label: "Personalized Learning Paths" },
                ].map((feature) => (
                  <div key={feature.label} className="flex items-center gap-4">
                    <span className="text-[#7D8161] text-lg">{feature.icon}</span>
                    <span className="text-base font-semibold text-neutral-700">{feature.label}</span>
                  </div>
                ))}
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex flex-wrap items-center gap-8 pt-4"
              >
                {/* Platform icons */}
                <div className="flex gap-4">
                  <div className="group/icon flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-[#7D8161]/5 border border-[#7D8161]/10 flex items-center justify-center group-hover/icon:bg-[#7D8161]/10 transition-colors">
                      <Monitor className="w-5 h-5 text-[#7D8161]" />
                    </div>
                    <span className="text-[9px] uppercase font-black tracking-widest text-neutral-400">Desktop</span>
                  </div>
                  <div className="group/icon flex flex-col items-center gap-2">
                    <div className="w-12 h-12 rounded-xl bg-[#7D8161]/5 border border-[#7D8161]/10 flex items-center justify-center group-hover/icon:bg-[#7D8161]/10 transition-colors">
                      <Laptop className="w-5 h-5 text-[#7D8161]" />
                    </div>
                    <span className="text-[9px] uppercase font-black tracking-widest text-neutral-400">Responsive</span>
                  </div>
                </div>

                {/* CTA */}
                <a
                  href="https://github.com/Surajgholase/Ai-Classroom"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 bg-[#7D8161] text-white text-[11px] uppercase font-black tracking-widest px-8 py-4 rounded-xl hover:bg-[#6a6e52] transition-all duration-300 shadow-[0_0_20px_rgba(125,129,97,0.3)] hover:shadow-[0_0_30px_rgba(125,129,97,0.4)]"
                >
                  View on GitHub
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
</div>
  );
}
