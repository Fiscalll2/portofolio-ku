"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Coffee, Heart, Music, Globe, Download } from "lucide-react";

const FUN_FACTS = [
  { icon: <Coffee size={14} />, text: "4+ cups of coffee/day" },
  { icon: <Heart size={14} />, text: "Open source contributor" },
  { icon: <Music size={14} />, text: "Codes to lo-fi beats" },
  { icon: <Globe size={14} />, text: "Remote-first advocate" },
];

const NUMBERS = [
  { value: "5+", label: "Years building products" },
  { value: "50+", label: "Projects shipped" },
  { value: "10M+", label: "Users impacted" },
  { value: "99%", label: "Client satisfaction" },
];

export function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-[#0a0a0f]"
      id="about"
    >
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute top-0 left-0 w-80 h-80 rounded-full blur-3xl opacity-8"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            {/* Main card */}
            <div className="relative">
              {/* Profile frame */}
              <div className="relative w-full max-w-sm mx-auto">
                <div className="aspect-square rounded-3xl glass border border-[rgba(99,102,241,0.2)] overflow-hidden flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/10 via-transparent to-[#06b6d4]/10" />
                  {/* Placeholder for headshot */}
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <div className="w-32 h-32 rounded-2xl bg-gradient-to-br from-[#6366f1] to-[#06b6d4] flex items-center justify-center text-white text-5xl font-bold shadow-2xl shadow-[#6366f1]/30">
                      AC
                    </div>
                    <div className="text-center">
                      <div className="text-lg font-bold text-[#e8e8f0]">Alex Chen</div>
                      <div className="text-[#6366f1] text-sm font-mono">Full Stack Engineer</div>
                    </div>
                    {/* Fun facts */}
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {FUN_FACTS.map((fact) => (
                        <div
                          key={fact.text}
                          className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-[rgba(99,102,241,0.1)] border border-[rgba(99,102,241,0.15)] text-xs text-[#52526b]"
                        >
                          <span className="text-[#6366f1]">{fact.icon}</span>
                          {fact.text}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Decorative elements */}
                <motion.div
                  className="absolute -top-3 -right-3 w-8 h-8 rounded-lg bg-[#6366f1] flex items-center justify-center text-white"
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                >
                  <span className="text-xs">✦</span>
                </motion.div>

                <motion.div
                  className="absolute -bottom-3 -left-3 px-3 py-2 glass rounded-xl border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1]"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 3, repeat: Infinity }}
                >
                  San Francisco, CA 🌉
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div variants={itemVariants}>
              <span className="inline-block px-4 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-6">
                About Me
              </span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold text-[#e8e8f0] mb-6 leading-tight"
            >
              Engineering with{" "}
              <span className="gradient-text">Intention</span>
            </motion.h2>

            <motion.div variants={itemVariants} className="space-y-4 text-[#52526b] leading-relaxed mb-8">
              <p>
                I&apos;m a full stack engineer with a deep passion for building products that people love. I&apos;ve spent the last 5 years working at companies like <span className="text-[#6366f1]">Vercel, Linear, and Stripe</span>, shipping code that millions of developers rely on daily.
              </p>
              <p>
                My engineering philosophy centers on three principles: <span className="text-[#e8e8f0]">performance</span>, <span className="text-[#e8e8f0]">maintainability</span>, and <span className="text-[#e8e8f0]">developer experience</span>. I believe great software is invisible — it just works, fast, every time.
              </p>
              <p>
                When I&apos;m not coding, you&apos;ll find me contributing to open source, writing technical deep-dives on my blog, or exploring the intersection of design and engineering.
              </p>
            </motion.div>

            {/* Stats grid */}
            <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mb-8">
              {NUMBERS.map((stat) => (
                <div
                  key={stat.label}
                  className="p-4 glass rounded-xl border border-[rgba(99,102,241,0.15)]"
                >
                  <div className="text-2xl font-bold gradient-text mb-1">{stat.value}</div>
                  <div className="text-xs text-[#52526b]">{stat.label}</div>
                </div>
              ))}
            </motion.div>

            {/* CTA */}
            <motion.div variants={itemVariants} className="flex gap-4">
              <motion.a
                href="/resume.pdf"
                className="flex items-center gap-2 px-6 py-3 rounded-xl bg-[#6366f1] text-white text-sm font-semibold hover:bg-[#4f46e5] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <Download size={15} />
                Download Resume
              </motion.a>
              <motion.button
                onClick={() => document.querySelector("#experience")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-6 py-3 rounded-xl glass border border-[rgba(99,102,241,0.3)] text-[#e8e8f0] text-sm hover:border-[rgba(99,102,241,0.6)] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                My Journey
              </motion.button>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
