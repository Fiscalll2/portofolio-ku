"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Code2,
  Database,
  Globe,
  Layers,
  Cpu,
  Terminal,
  GitBranch,
  Cloud,
  Zap,
  Box,
  Shield,
  Palette,
} from "lucide-react";

interface SkillCard {
  icon: React.ReactNode;
  name: string;
  level: number;
  color: string;
  category: "frontend" | "backend" | "tools";
  description?: string;
  size?: "small" | "medium" | "large";
}

const skills: SkillCard[] = [
  {
    icon: <Globe size={22} />,
    name: "React & Next.js",
    level: 97,
    color: "#61dafb",
    category: "frontend",
    description: "App Router, RSC, Server Actions",
    size: "large",
  },
  {
    icon: <Code2 size={22} />,
    name: "TypeScript",
    level: 95,
    color: "#3178c6",
    category: "frontend",
    description: "Advanced generics & patterns",
    size: "medium",
  },
  {
    icon: <Palette size={22} />,
    name: "Tailwind CSS",
    level: 92,
    color: "#38bdf8",
    category: "frontend",
    description: "Custom design systems",
    size: "medium",
  },
  {
    icon: <Zap size={22} />,
    name: "Framer Motion",
    level: 88,
    color: "#e535ab",
    category: "frontend",
    description: "Complex animations",
    size: "small",
  },
  {
    icon: <Cpu size={22} />,
    name: "Node.js",
    level: 91,
    color: "#68a063",
    category: "backend",
    description: "Express, Fastify, REST & GraphQL",
    size: "large",
  },
  {
    icon: <Database size={22} />,
    name: "PostgreSQL",
    level: 87,
    color: "#336791",
    category: "backend",
    description: "Query optimization & indexing",
    size: "medium",
  },
  {
    icon: <Layers size={22} />,
    name: "Prisma / Drizzle",
    level: 89,
    color: "#5a67d8",
    category: "backend",
    description: "Type-safe database operations",
    size: "medium",
  },
  {
    icon: <Shield size={22} />,
    name: "Redis",
    level: 82,
    color: "#dc382d",
    category: "backend",
    description: "Caching & pub/sub",
    size: "small",
  },
  {
    icon: <Cloud size={22} />,
    name: "AWS & Vercel",
    level: 85,
    color: "#ff9900",
    category: "tools",
    description: "EC2, S3, Lambda, Edge",
    size: "large",
  },
  {
    icon: <GitBranch size={22} />,
    name: "Git & CI/CD",
    level: 93,
    color: "#f05032",
    category: "tools",
    description: "GitHub Actions, workflows",
    size: "medium",
  },
  {
    icon: <Box size={22} />,
    name: "Docker",
    level: 83,
    color: "#2496ed",
    category: "tools",
    description: "Containerization & compose",
    size: "medium",
  },
  {
    icon: <Terminal size={22} />,
    name: "Linux / Shell",
    level: 80,
    color: "#4ade80",
    category: "tools",
    description: "Bash scripting & automation",
    size: "small",
  },
];

function useTilt() {
  const [transform, setTransform] = useState("perspective(1000px) rotateX(0deg) rotateY(0deg)");
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    setTransform(
      `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
    );
    setGlowPos({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTransform("perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)");
  };

  return { transform, glowPos, handleMouseMove, handleMouseLeave };
}

function SkillCardComponent({ skill, index }: { skill: SkillCard; index: number }) {
  const { transform, glowPos, handleMouseMove, handleMouseLeave } = useTilt();
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true });

  const sizeClasses = {
    large: "col-span-2 md:col-span-2 row-span-1 md:row-span-2",
    medium: "col-span-2 row-span-1",
    small: "col-span-1 row-span-1",
  };

  return (
    <motion.div
      ref={cardRef}
      className={`${sizeClasses[skill.size ?? "medium"]} group relative`}
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.08 }}
    >
      <div
        className="relative h-full glass rounded-2xl border border-[rgba(99,102,241,0.15)] overflow-hidden cursor-default transition-all duration-300 group-hover:border-[rgba(99,102,241,0.4)]"
        style={{
          transform,
          transition: "transform 0.1s ease",
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Dynamic glow follow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(300px circle at ${glowPos.x}% ${glowPos.y}%, ${skill.color}15, transparent 60%)`,
          }}
        />

        {/* Top accent line */}
        <div
          className="absolute top-0 left-0 right-0 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: `linear-gradient(90deg, transparent, ${skill.color}80, transparent)`,
          }}
        />

        <div className="relative z-10 p-5 h-full flex flex-col justify-between">
          <div>
            {/* Icon */}
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 transition-transform duration-300 group-hover:scale-110"
              style={{ background: `${skill.color}20`, color: skill.color }}
            >
              {skill.icon}
            </div>

            {/* Name */}
            <h3 className="text-[#e8e8f0] font-semibold text-sm mb-1">{skill.name}</h3>
            {skill.description && (
              <p className="text-[#52526b] text-xs leading-relaxed">{skill.description}</p>
            )}
          </div>

          {/* Skill level bar */}
          <div className="mt-4">
            <div className="flex justify-between items-center mb-1.5">
              <span className="text-xs text-[#52526b] font-mono capitalize">{skill.category}</span>
              <span className="text-xs font-mono" style={{ color: skill.color }}>
                {skill.level}%
              </span>
            </div>
            <div className="h-1 rounded-full bg-[rgba(255,255,255,0.05)] overflow-hidden">
              <motion.div
                className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${skill.color}80, ${skill.color})` }}
                initial={{ width: 0 }}
                animate={isInView ? { width: `${skill.level}%` } : {}}
                transition={{ duration: 1, delay: index * 0.08 + 0.3, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function CategoryLabel({ label, color }: { label: string; color: string }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <div className="w-1 h-6 rounded-full" style={{ background: color }} />
      <span className="text-sm font-semibold text-[#e8e8f0] tracking-widest uppercase">
        {label}
      </span>
      <div className="flex-1 h-px bg-[rgba(99,102,241,0.1)]" />
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const frontend = skills.filter((s) => s.category === "frontend");
  const backend = skills.filter((s) => s.category === "backend");
  const tools = skills.filter((s) => s.category === "tools");

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      id="skills"
    >
      {/* Background */}
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 dot-pattern opacity-30" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-4">
            Technical Arsenal
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0] mb-4">
            Skills &{" "}
            <span className="gradient-text">Expertise</span>
          </h2>
          <p className="text-[#52526b] max-w-xl mx-auto">
            A curated stack refined through years of shipping production-grade software.
          </p>
        </motion.div>

        {/* Bento grid layout */}
        <div className="space-y-12">
          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
          >
            <CategoryLabel label="Frontend" color="#61dafb" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: "130px" }}>
              {frontend.map((skill, i) => (
                <SkillCardComponent key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
          >
            <CategoryLabel label="Backend" color="#68a063" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: "130px" }}>
              {backend.map((skill, i) => (
                <SkillCardComponent key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Tools */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            <CategoryLabel label="Tools & DevOps" color="#ff9900" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4" style={{ gridAutoRows: "130px" }}>
              {tools.map((skill, i) => (
                <SkillCardComponent key={skill.name} skill={skill} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
