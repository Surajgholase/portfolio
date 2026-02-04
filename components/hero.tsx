"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { ArrowRight, Info, ExternalLink } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const Header = () => (
  <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-8 lg:px-16 py-8 bg-transparent">
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 backdrop-blur-md hover:bg-white hover:text-[#7D8161] transition-all cursor-pointer group"
    >
      <Info className="w-5 h-5 group-hover:rotate-12 transition-transform" />
    </motion.div>

    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex gap-6 lg:gap-10 items-center bg-white/10 backdrop-blur-2xl px-8 py-3 rounded-full border border-white/10 shadow-2xl"
    >
      {["About", "Work", "Service", "Contact"].map((item) => (
        <a 
          key={item}
          href={`#${item.toLowerCase()}`} 
          className="text-[10px] font-black uppercase tracking-widest text-white/60 hover:text-white transition-colors relative group"
        >
          {item}
          <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-white transition-all group-hover:w-full" />
        </a>
      ))}
    </motion.div>

    {/* <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-center gap-3"
    >
       <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
       <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/60"></span>
    </motion.div> */}
  </header>
);

export function Hero() {
  const [isMounted, setIsMounted] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse parallax setup
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 150 };
  const dx = useSpring(useTransform(mouseX, [-0.5, 0.5], [-30, 30]), springConfig);
  const dy = useSpring(useTransform(mouseY, [-0.5, 0.5], [-30, 30]), springConfig);
  const imgX = useSpring(useTransform(dx, [-30, 30], [-10, 10]), springConfig);

  useEffect(() => {
    setIsMounted(true);
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth) - 0.5);
      mouseY.set((clientY / innerHeight) - 0.5);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  if (!isMounted) return null;

  return (
    <section ref={containerRef} className="relative min-h-[110vh] bg-[#7D8161] flex flex-col items-center overflow-hidden pt-32 selection:bg-white selection:text-[#7D8161]">
      {/* Premium Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
      
      <Header />
      
      {/* Parallax Background Text */}
      <div className="absolute top-[10%] w-full flex justify-center pointer-events-none select-none overflow-hidden z-0">
        <motion.h1 
          style={{ x: dx, y: dy }}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
          className="text-[35vw] font-black text-white/[0.07] leading-none tracking-tighter font-serif"
        >
          JANBA
        </motion.h1>
      </div>

      <div className="relative z-10 w-full max-w-7xl px-8 lg:px-16 grid grid-cols-12 gap-4 mt-20">
        {/* Left Side Labels */}
        <div className="col-span-12 lg:col-span-3 space-y-24 pt-24 order-2 lg:order-1">
          {[
            { label: "Identity", val: "Janba Gholase", sub: "Creative Developer" },
            { label: "Specialization", val: "Full Stack", sub: "AI Integration" }
          ].map((item, i) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + (i * 0.2), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <p className="text-[9px] uppercase font-black tracking-[0.4em] text-white/40">{item.label}</p>
              <div className="space-y-0 text-white uppercase italic">
                <p className="text-xl font-black leading-none">{item.val}</p>
                <p className="text-[11px] font-bold tracking-widest text-[#F2F2EB]/60 ml-[2px]">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Center Portrait with Interactive Tilt */}
        <div className="col-span-12 lg:col-span-6 flex flex-col items-center order-1 lg:order-2">
          <motion.div 
            initial={{ opacity: 0, y: 50, rotateY: 20 }}
            animate={{ opacity: 1, y: 0, rotateY: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[480px] aspect-[4/5] rounded-[3.5rem] overflow-hidden shadow-[0_50px_100px_rgba(0,0,0,0.4)] border border-white/10 group"
          >
            <motion.img
              src="/IMG_8119-removebg-preview.png"
              alt="Janba Gholase"
              style={{ x: imgX, scale: 1.05 }}
              className="w-full h-full object-cover"
            />
            
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
            
            {/* Elevated QR Code Container */}
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 5 }}
              className="absolute top-10 right-10 z-20 bg-white/95 backdrop-blur-xl p-2.5 rounded-3xl shadow-2xl border border-white/20"
            >
              <img src="/qr-code.png" alt="QR" className="w-12 h-12 grayscale group-hover:grayscale-0 transition-all duration-500" />
            </motion.div>

            {/* View Projects Floating Badge */}
            {/* <motion.div 
              whileHover={{ scale: 1.05 }}
              className="absolute bottom-10 left-10 z-20"
            >
               <a href="#projects" className="flex items-center gap-3 bg-white text-black px-6 py-3 rounded-full font-black text-[10px] uppercase tracking-widest shadow-2xl hover:bg-[#7D8161] hover:text-white transition-colors group/btn">
                  View Works
                  <ExternalLink className="w-3 h-3 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform" />
               </a>
            </motion.div> */}
          </motion.div>
        </div>

        {/* Right Side Labels */}
        <div className="col-span-12 lg:col-span-3 space-y-24 pt-24 text-left lg:text-right order-3">
          {[
            { label: "Tenure", val: "Since 2023", sub: "Based in India" },
            { label: "Status", val: "Active Build", sub: "Next.js & AI" }
          ].map((item, i) => (
            <motion.div 
              key={item.label}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8 + (i * 0.2), duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-2"
            >
              <p className="text-[9px] uppercase font-black tracking-[0.4em] text-white/40">{item.label}</p>
              <div className="space-y-0 text-white uppercase italic">
                <p className="text-xl font-black leading-none">{item.val}</p>
                <p className="text-[11px] font-bold tracking-widest text-[#F2F2EB]/60 mr-[2px]">{item.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Cinematic Tagline */}
      <div className="w-full max-w-5xl px-8 lg:px-16 mt-20 mb-32 z-10 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-white text-4xl lg:text-6xl font-black tracking-tighter leading-tight"
        >
          Engineering <span className="text-white/40">Intelligent</span> Systems <br />
          & <span className="italic font-serif">AI</span> Powered Solutions.
        </motion.h2>
      </div>

    </section>
  );
}


