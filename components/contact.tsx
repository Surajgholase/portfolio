"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Github, Linkedin, Send, MapPin, Copy, Check } from "lucide-react";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText("surajgholase41@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <footer id="contact" className="relative bg-[#7D8161] text-white overflow-hidden pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-8 lg:px-12">
        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 mb-32">
          {/* Left Side: Info */}
          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-none">
                LET'S BUILD <br />
                <span className="text-white/40">SOMETHING</span> <br />
                GREAT.
              </h2>
              <p className="text-lg text-white/70 max-w-md font-medium">
                I'm currently available for freelance work and full-time opportunities. 
                If you have a project in mind, let's talk.
              </p>
            </motion.div>

            <div className="space-y-8">
              <div className="group cursor-pointer" onClick={copyEmail}>
                <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40 mb-2">Email Me</p>
                <div className="flex items-center gap-4">
                  <span className="text-2xl lg:text-3xl font-bold border-b-2 border-white/20 group-hover:border-white transition-colors">
                    surajgholase41@gmail.com
                  </span>
                  <div className="p-2 bg-white/10 rounded-full group-hover:bg-white group-hover:text-[#7D8161] transition-all">
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-12">
                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Follow</p>
                  <div className="flex gap-4">
                    {[
                      { icon: Github, href: "https://github.com/Surajgholase" },
                      { icon: Linkedin, href: "https://www.linkedin.com/in/janba-gholase5" },
                    ].map((social, i) => (
                      <motion.a
                        key={i}
                        href={social.href}
                        whileHover={{ y: -3 }}
                        className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#7D8161] transition-all"
                      >
                        <social.icon className="w-5 h-5" />
                      </motion.a>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/40">Location</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-white/40" />
                    <p className="text-sm font-bold tracking-wide">Kolhapur, India</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-white/5 backdrop-blur-xl rounded-3xl p-8 lg:p-12 border border-white/10"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/50 ml-1">Your Name</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formState.name}
                  onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                  className="w-full bg-white/5 border-b border-white/20 py-4 px-2 outline-none focus:border-white transition-colors text-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/50 ml-1">Your Email</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  className="w-full bg-white/5 border-b border-white/20 py-4 px-2 outline-none focus:border-white transition-colors text-lg"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold tracking-[0.2em] text-white/50 ml-1">Message</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project..."
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  className="w-full bg-white/5 border-b border-white/20 py-4 px-2 outline-none focus:border-white transition-colors text-lg resize-none"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                disabled={isSubmitting}
                className={`w-full py-6 rounded-2xl font-black uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${
                  submitted 
                    ? "bg-green-500 text-white" 
                    : "bg-white text-[#7D8161] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
                }`}
              >
                {isSubmitting ? (
                  <div className="w-6 h-6 border-2 border-[#7D8161] border-t-transparent rounded-full animate-spin" />
                ) : submitted ? (
                  <>
                    <Check className="w-5 h-5" />
                    Sent Successfully
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    Send Message
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>

        {/* Massive Typography */}
        <div className="relative pt-12 border-t border-white/10">
          {/* <motion.h2 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-[22vw] font-black text-center leading-none tracking-tighter select-none opacity-10"
          >
            JANBA
          </motion.h2> */}

          <div className="grid grid-cols-1 lg:grid-cols-3 items-center gap-8 mt-12 text-[10px] uppercase font-black tracking-[0.3em] text-white/40">
            <div className="flex justify-center lg:justify-start">
              <p>© 2024 JANBA GHOLASE</p>
            </div>
            <div className="flex justify-center" />
            <div className="flex justify-center lg:justify-end gap-12">
              <span>DESIGNED BY ME</span>
              <span>BUILT WITH NEXT.JS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] pointer-events-none" />
    </footer>
  );
}
