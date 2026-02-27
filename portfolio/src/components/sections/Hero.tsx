"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, type Variants } from "framer-motion";
import { ArrowDown, Sparkles, Code2, Zap } from "lucide-react";

const TYPEWRITER_WORDS = [
  "Full Stack Engineer",
  "React Specialist",
  "Backend Architect",
  "UI/UX Craftsman",
  "Performance Obsessed",
];

function TypewriterEffect() {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    const word = TYPEWRITER_WORDS[currentWordIndex];
    
    if (isPaused) {
      const timer = setTimeout(() => setIsPaused(false), 1500);
      return () => clearTimeout(timer);
    }

    if (!isDeleting && currentText === word) {
      setIsPaused(true);
      setIsDeleting(true);
      return;
    }

    if (isDeleting && currentText === "") {
      setIsDeleting(false);
      setCurrentWordIndex((prev) => (prev + 1) % TYPEWRITER_WORDS.length);
      return;
    }

    const delta = isDeleting ? 50 : 100;
    const timer = setTimeout(() => {
      setCurrentText(
        isDeleting
          ? word.substring(0, currentText.length - 1)
          : word.substring(0, currentText.length + 1)
      );
    }, delta);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, isPaused]);

  return (
    <span className="gradient-text font-mono">
      {currentText}
      <span className="animate-[blink_1s_step-end_infinite] text-[#6366f1]">|</span>
    </span>
  );
}

function FloatingOrb({
  className,
  style,
  delay = 0,
}: {
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
}) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl opacity-20 ${className}`}
      style={style}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.15, 0.25, 0.15],
      }}
      transition={{
        duration: 4 + delay,
        repeat: Infinity,
        ease: "easeInOut",
        delay,
      }}
    />
  );
}

function TechBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <motion.div
      className="flex items-center gap-2 px-3 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.2)] text-xs text-[#52526b] hover:text-[#e8e8f0] hover:border-[rgba(99,102,241,0.5)] transition-all duration-300 cursor-default"
      whileHover={{ scale: 1.05, y: -2 }}
    >
      {icon}
      <span>{label}</span>
    </motion.div>
  );
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const scrollToNext = () => {
    const el = document.querySelector("#about");
    el?.scrollIntoView({ behavior: "smooth" });
  };

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden mesh-gradient"
      id="hero"
    >
      {/* Grid pattern */}
      <div className="absolute inset-0 grid-pattern opacity-40" />

      {/* Floating orbs */}
      <FloatingOrb
        className="w-96 h-96 bg-[#6366f1]"
        style={{ top: "10%", left: "10%" }}
        delay={0}
      />
      <FloatingOrb
        className="w-64 h-64 bg-[#8b5cf6]"
        style={{ bottom: "20%", right: "10%" }}
        delay={1.5}
      />
      <FloatingOrb
        className="w-48 h-48 bg-[#06b6d4]"
        style={{ top: "50%", right: "25%" }}
        delay={3}
      />

      {/* Main content */}
      <motion.div
        className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 w-full"
        style={{ y, opacity }}
      >
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16"
        >
          {/* Left: Text content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[rgba(99,102,241,0.3)] text-sm mb-8">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[#52526b]">Available for hire</span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight mb-6"
            >
              <span
                className="block glitch-text text-[#e8e8f0] mb-2"
                data-text="Crafting"
              >
                Crafting
              </span>
              <span
                className="block glitch-text text-[#e8e8f0] mb-2"
                data-text="Digital"
              >
                Digital
              </span>
              <span className="block gradient-text-2">Experiences</span>
            </motion.h1>

            {/* Typewriter subtitle */}
            <motion.div
              variants={itemVariants}
              className="text-xl md:text-2xl text-[#52526b] mb-8 font-light min-h-[2rem]"
            >
              <TypewriterEffect />
            </motion.div>

            {/* Description */}
            <motion.p
              variants={itemVariants}
              className="text-base text-[#52526b] leading-relaxed max-w-xl mx-auto lg:mx-0 mb-10"
            >
              I build scalable, high-performance applications that push the boundaries of what&apos;s possible on the web. 5+ years turning complex problems into elegant solutions.
            </motion.p>

            {/* Tech badges */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-2 justify-center lg:justify-start mb-10"
            >
              <TechBadge icon={<Code2 size={12} />} label="Next.js" />
              <TechBadge icon={<Zap size={12} />} label="TypeScript" />
              <TechBadge icon={<Sparkles size={12} />} label="React" />
              <TechBadge icon={<Code2 size={12} />} label="Node.js" />
              <TechBadge icon={<Zap size={12} />} label="PostgreSQL" />
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <motion.button
                onClick={() => document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })}
                className="group relative px-8 py-4 rounded-2xl bg-[#6366f1] text-white font-semibold text-sm overflow-hidden"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                <span className="relative z-10 flex items-center justify-center gap-2">
                  View My Work
                  <motion.span
                    className="inline-block"
                    animate={{ x: [0, 4, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    →
                  </motion.span>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-[#4f46e5] to-[#7c3aed]"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="px-8 py-4 rounded-2xl glass border border-[rgba(99,102,241,0.3)] text-[#e8e8f0] font-semibold text-sm hover:border-[rgba(99,102,241,0.6)] transition-colors"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get In Touch
              </motion.button>
            </motion.div>
          </div>

          {/* Right: 3D Visual placeholder */}
          <motion.div
            variants={itemVariants}
            className="relative flex-shrink-0"
          >
            <div className="relative w-72 h-72 md:w-80 md:h-80 lg:w-96 lg:h-96">
              {/* Outer ring */}
              <motion.div
                className="absolute inset-0 rounded-full border border-[rgba(99,102,241,0.2)]"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              >
                {[0, 90, 180, 270].map((angle) => (
                  <div
                    key={angle}
                    className="absolute w-3 h-3 rounded-full bg-[#6366f1] border-2 border-[#0a0a0f]"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${angle}deg) translateX(calc(50% - 6px + 186px)) translateY(-50%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Middle ring */}
              <motion.div
                className="absolute inset-8 rounded-full border border-[rgba(139,92,246,0.2)]"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
              >
                {[45, 135, 225, 315].map((angle) => (
                  <div
                    key={angle}
                    className="absolute w-2 h-2 rounded-full bg-[#8b5cf6] border-2 border-[#0a0a0f]"
                    style={{
                      top: "50%",
                      left: "50%",
                      transform: `rotate(${angle}deg) translateX(calc(50% - 4px + 138px)) translateY(-50%)`,
                    }}
                  />
                ))}
              </motion.div>

              {/* Center profile area */}
              <div className="absolute inset-16 rounded-full glass border border-[rgba(99,102,241,0.3)] flex items-center justify-center overflow-hidden glow-accent">
                <div className="absolute inset-0 bg-gradient-to-br from-[#6366f1]/20 to-[#06b6d4]/20" />
                {/* Placeholder avatar */}
                <div className="relative z-10 flex flex-col items-center gap-2">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#6366f1] to-[#06b6d4] flex items-center justify-center text-white text-2xl font-bold">
                    AC
                  </div>
                  <span className="text-xs text-[#52526b] font-mono">5+ yrs exp</span>
                </div>
              </div>

              {/* Floating cards */}
              <motion.div
                className="absolute -top-4 -right-4 glass border border-[rgba(99,102,241,0.3)] rounded-xl px-3 py-2 text-xs"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-[#e8e8f0] font-mono">50+ Projects</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute -bottom-4 -left-4 glass border border-[rgba(99,102,241,0.3)] rounded-xl px-3 py-2 text-xs"
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#6366f1]" />
                  <span className="text-[#e8e8f0] font-mono">99% Satisfaction</span>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -left-12 glass border border-[rgba(6,182,212,0.3)] rounded-xl px-3 py-2 text-xs"
                animate={{ x: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              >
                <span className="text-[#06b6d4] font-mono">TypeScript</span>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#52526b] hover:text-[#e8e8f0] transition-colors"
          onClick={scrollToNext}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          whileHover={{ scale: 1.1 }}
        >
          <span className="text-xs font-mono tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0f] to-transparent pointer-events-none" />
    </section>
  );
}
