"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";

interface Experience {
  id: number;
  role: string;
  company: string;
  companyUrl?: string;
  location: string;
  period: string;
  duration: string;
  description: string;
  achievements: string[];
  tags: string[];
  accent: string;
  current?: boolean;
}

const experiences: Experience[] = [
  {
    id: 1,
    role: "Senior Full Stack Engineer",
    company: "Vercel",
    companyUrl: "#",
    location: "San Francisco, CA (Remote)",
    period: "2023 — Present",
    duration: "1.5 yrs",
    description:
      "Leading frontend infrastructure for Next.js-based enterprise products serving 50M+ monthly users. Driving Core Web Vitals optimization and developer experience improvements.",
    achievements: [
      "Reduced TTFB by 62% through edge caching strategies",
      "Built real-time collaboration features with 10k+ concurrent users",
      "Mentored 4 junior engineers, increasing team velocity by 35%",
    ],
    tags: ["Next.js", "TypeScript", "Edge Functions", "PostgreSQL", "Redis"],
    accent: "#6366f1",
    current: true,
  },
  {
    id: 2,
    role: "Full Stack Engineer",
    company: "Linear",
    companyUrl: "#",
    location: "San Francisco, CA (Remote)",
    period: "2021 — 2023",
    duration: "2 yrs",
    description:
      "Developed core product features for a B2B SaaS project management tool. Specialized in real-time sync architecture and performance-critical UI components.",
    achievements: [
      "Architected offline-first sync engine with conflict resolution",
      "Shipped keyboard-first command palette used by 200k+ users",
      "Improved app startup time from 3.2s to 0.8s",
    ],
    tags: ["React", "GraphQL", "Electron", "Node.js", "CRDTs"],
    accent: "#8b5cf6",
  },
  {
    id: 3,
    role: "Frontend Engineer",
    company: "Stripe",
    companyUrl: "#",
    location: "New York, NY",
    period: "2020 — 2021",
    duration: "1 yr",
    description:
      "Built payment UI components used by millions of merchants worldwide. Focused on accessibility, internationalization, and Stripe's design system.",
    achievements: [
      "Implemented 12 WCAG 2.1 AA compliant UI components",
      "Added 15 locale support for international payment flows",
      "Reduced bundle size by 28% through code splitting",
    ],
    tags: ["React", "TypeScript", "SASS", "Jest", "Accessibility"],
    accent: "#06b6d4",
  },
  {
    id: 4,
    role: "Software Engineer",
    company: "Figma",
    companyUrl: "#",
    location: "San Francisco, CA",
    period: "2018 — 2020",
    duration: "2 yrs",
    description:
      "Worked on Figma's canvas rendering engine and plugin API. Contributed to WebAssembly performance optimizations and plugin ecosystem development.",
    achievements: [
      "Optimized canvas rendering for files with 10k+ nodes",
      "Built plugin API used by 3000+ community plugins",
      "Contributed to WebGL-based rendering pipeline",
    ],
    tags: ["WebGL", "WASM", "TypeScript", "C++", "Canvas API"],
    accent: "#f59e0b",
  },
];

function TimelineEntry({ exp, index }: { exp: Experience; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-8 group"
      initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Timeline node */}
      <div className="relative flex flex-col items-center flex-shrink-0">
        <motion.div
          className="relative z-10 w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 group-hover:scale-110"
          style={{
            borderColor: exp.accent,
            background: `${exp.accent}20`,
            boxShadow: isInView ? `0 0 20px ${exp.accent}40` : "none",
          }}
          animate={isInView ? { boxShadow: [`0 0 0px ${exp.accent}00`, `0 0 20px ${exp.accent}40`] } : {}}
          transition={{ delay: 0.3 }}
        >
          <Briefcase size={18} style={{ color: exp.accent }} />
          {exp.current && (
            <motion.div
              className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          )}
        </motion.div>
      </div>

      {/* Content */}
      <div className="flex-1 pb-12">
        <motion.div
          className="glass rounded-2xl border transition-all duration-300 overflow-hidden group-hover:border-[rgba(99,102,241,0.4)]"
          style={{ borderColor: `${exp.accent}25` }}
          whileHover={{ y: -4 }}
          transition={{ duration: 0.2 }}
        >
          {/* Top accent */}
          <div className="h-px w-full" style={{ background: `linear-gradient(90deg, ${exp.accent}, transparent)` }} />

          <div className="p-6">
            {/* Header */}
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <h3 className="text-lg font-bold text-[#e8e8f0] mb-1">{exp.role}</h3>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm" style={{ color: exp.accent }}>
                    {exp.company}
                  </span>
                  {exp.companyUrl && (
                    <a href={exp.companyUrl} className="text-[#52526b] hover:text-[#e8e8f0] transition-colors">
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-1.5">
                <div className="flex items-center gap-1.5 text-xs text-[#52526b]">
                  <Calendar size={11} />
                  <span>{exp.period}</span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#52526b]">
                  <MapPin size={11} />
                  <span>{exp.location}</span>
                </div>
                {exp.current && (
                  <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-xs border border-emerald-500/30">
                    Current
                  </span>
                )}
              </div>
            </div>

            {/* Description */}
            <p className="text-[#52526b] text-sm leading-relaxed mb-5">{exp.description}</p>

            {/* Achievements */}
            <ul className="space-y-2 mb-5">
              {exp.achievements.map((achievement, i) => (
                <motion.li
                  key={i}
                  className="flex items-start gap-3 text-sm text-[#e8e8f0]/80"
                  initial={{ opacity: 0, x: -10 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                >
                  <span
                    className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 rounded-full"
                    style={{ background: exp.accent }}
                  />
                  {achievement}
                </motion.li>
              ))}
            </ul>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {exp.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                  style={{
                    color: exp.accent,
                    borderColor: `${exp.accent}30`,
                    background: `${exp.accent}10`,
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

function AnimatedTimeline() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={ref} className="absolute left-6 top-6 bottom-0 w-px">
      {/* Static line */}
      <div className="absolute inset-0 bg-[rgba(99,102,241,0.1)]" />
      {/* Animated fill */}
      <motion.div
        className="absolute top-0 left-0 w-full timeline-line origin-top"
        style={{ scaleY, height: "100%" }}
      />
    </div>
  );
}

export function Experience() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-[#0a0a0f]"
      id="experience"
    >
      {/* Subtle background */}
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl opacity-10"
        style={{ background: "radial-gradient(circle, #6366f1, transparent)" }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-4">
            Career Journey
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0] mb-4">
            Work{" "}
            <span className="gradient-text">Experience</span>
          </h2>
          <p className="text-[#52526b] max-w-xl mx-auto">
            5+ years building products at world-class companies, from early-stage startups to industry leaders.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-3 gap-4 mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {[
            { value: "5+", label: "Years Experience" },
            { value: "4", label: "Companies" },
            { value: "50+", label: "Projects Shipped" },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-2xl border border-[rgba(99,102,241,0.15)] p-5 text-center">
              <div className="text-3xl font-bold gradient-text mb-1">{stat.value}</div>
              <div className="text-[#52526b] text-xs">{stat.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Timeline */}
        <div className="relative pl-16 sm:pl-20">
          <AnimatedTimeline />
          {experiences.map((exp, i) => (
            <TimelineEntry key={exp.id} exp={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
