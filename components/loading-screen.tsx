"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const codeLines = [
  "import { Portfolio } from './janba'",
  "const dev = new FullStackDeveloper()",
  "dev.skills = ['React', 'Node.js', 'AI']",
  "await dev.buildSomethingCool()",
  "// Ready. Let's go.",
];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [visibleLines, setVisibleLines] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let line = 0;
    const lineInterval = setInterval(() => {
      if (line < codeLines.length) {
        setVisibleLines((prev) => [...prev, line]);
        line++;
      } else {
        clearInterval(lineInterval);
      }
    }, 300);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(() => {
            setDone(true);
            setTimeout(onComplete, 600);
          }, 200);
          return 100;
        }
        return prev + 2;
      });
    }, 30);

    return () => {
      clearInterval(lineInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[9999] bg-[#050508] flex flex-col items-center justify-center"
        >
          {/* Grid background */}
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(59,130,246,1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,1) 1px, transparent 1px)",
              backgroundSize: "60px 60px",
            }}
          />

          {/* Glow orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 w-full max-w-lg px-8">
            {/* Logo */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 flex items-center gap-3"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-black text-sm">
                J
              </div>
              <span className="text-white/40 text-xs font-mono uppercase tracking-widest">
                janba.dev — initializing
              </span>
            </motion.div>

            {/* Terminal */}
            <div className="glass rounded-2xl p-6 border border-white/[0.06] font-mono text-sm mb-8">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-500/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                <div className="w-3 h-3 rounded-full bg-green-500/60" />
                <span className="ml-2 text-white/20 text-[10px] tracking-widest uppercase">terminal</span>
              </div>
              <div className="space-y-2 min-h-[120px]">
                {codeLines.map((line, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={visibleLines.includes(i) ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.3 }}
                    className="flex items-start gap-3"
                  >
                    <span className="text-blue-400/50 select-none shrink-0">{String(i + 1).padStart(2, "0")}</span>
                    <span className={i === codeLines.length - 1 ? "text-green-400" : "text-white/60"}>
                      {line}
                      {visibleLines.includes(i) && i === visibleLines[visibleLines.length - 1] && i < codeLines.length - 1 && (
                        <motion.span
                          animate={{ opacity: [1, 0] }}
                          transition={{ duration: 0.5, repeat: Infinity }}
                          className="ml-0.5 text-blue-400"
                        >
                          |
                        </motion.span>
                      )}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Progress bar */}
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-white/30 text-[10px] font-mono uppercase tracking-widest">Loading</span>
                <span className="text-white/30 text-[10px] font-mono">{progress}%</span>
              </div>
              <div className="h-[2px] bg-white/5 rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{
                    width: `${progress}%`,
                    background: "linear-gradient(90deg, #3B82F6, #8B5CF6, #06B6D4)",
                  }}
                  transition={{ ease: "easeOut" }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
