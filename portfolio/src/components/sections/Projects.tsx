"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, ArrowRight, Star, GitFork } from "lucide-react";

interface Project {
  id: number;
  title: string;
  description: string;
  longDescription: string;
  tags: string[];
  accent: string;
  stars: string;
  forks: string;
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  status: "live" | "beta" | "archived";
  year: string;
  category: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "NovaSaaS Dashboard",
    description: "Enterprise analytics platform with real-time data visualization and AI-powered insights.",
    longDescription:
      "Built with Next.js App Router and Server Components for lightning-fast performance. Features real-time WebSocket updates, complex D3.js charts, and a multi-tenant architecture serving Fortune 500 clients.",
    tags: ["Next.js", "TypeScript", "Prisma", "WebSockets", "D3.js", "Redis"],
    accent: "#6366f1",
    stars: "2.4k",
    forks: "340",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    status: "live",
    year: "2024",
    category: "SaaS Platform",
  },
  {
    id: 2,
    title: "Synapse AI",
    description: "Real-time AI pair programmer with contextual code suggestions and refactoring capabilities.",
    longDescription:
      "Integrates OpenAI GPT-4 and Claude APIs with a custom LSP (Language Server Protocol) implementation. Supports 20+ programming languages and processes 1M+ code completions daily.",
    tags: ["React", "Node.js", "OpenAI API", "LSP", "WASM", "Monaco Editor"],
    accent: "#8b5cf6",
    stars: "5.1k",
    forks: "620",
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    status: "live",
    year: "2024",
    category: "Developer Tool",
  },
  {
    id: 3,
    title: "Flux Design System",
    description: "Production-ready component library with 80+ components, dark mode, and full TypeScript support.",
    longDescription:
      "A comprehensive design system built on Radix UI primitives with full accessibility support. Includes Storybook documentation, visual regression tests, and automated release pipelines.",
    tags: ["React", "Radix UI", "Storybook", "Vitest", "Figma API"],
    accent: "#06b6d4",
    stars: "3.8k",
    forks: "410",
    githubUrl: "#",
    featured: false,
    status: "live",
    year: "2023",
    category: "Open Source",
  },
  {
    id: 4,
    title: "EdgeDB Studio",
    description: "Visual database schema designer and query builder for EdgeDB with syntax highlighting.",
    longDescription:
      "Browser-based IDE with AST-level query validation, schema visualization using force-directed graphs, and a migration assistant powered by static analysis.",
    tags: ["TypeScript", "CodeMirror", "D3.js", "EdgeDB", "GraphQL"],
    accent: "#f59e0b",
    stars: "1.2k",
    forks: "89",
    liveUrl: "#",
    githubUrl: "#",
    featured: false,
    status: "beta",
    year: "2023",
    category: "Dev Tools",
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const statusColors = {
    live: { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/30" },
    beta: { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/30" },
    archived: { bg: "bg-[#52526b]/20", text: "text-[#52526b]", border: "border-[#52526b]/30" },
  };

  const status = statusColors[project.status];

  return (
    <motion.article
      ref={ref}
      className={`relative group col-span-2 ${project.featured ? "md:col-span-2" : "md:col-span-1"}`}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <motion.div
        className="relative h-full glass rounded-2xl border overflow-hidden cursor-default"
        style={{ borderColor: `${project.accent}25` }}
        whileHover={{
          y: -6,
          borderColor: `${project.accent}50`,
          boxShadow: `0 20px 60px ${project.accent}15, 0 4px 20px ${project.accent}10`,
        }}
        transition={{ duration: 0.3 }}
      >
        {/* Gradient top bar */}
        <div
          className="h-1 w-full"
          style={{ background: `linear-gradient(90deg, ${project.accent}, transparent)` }}
        />

        {/* Hover glow */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{
                background: `radial-gradient(400px circle at center, ${project.accent}08, transparent)`,
              }}
            />
          )}
        </AnimatePresence>

        <div className="p-6">
          {/* Header */}
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-mono text-[#52526b]">{project.year}</span>
                <span className="text-[#52526b]/40">·</span>
                <span className="text-xs text-[#52526b]">{project.category}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs border ${status.bg} ${status.text} ${status.border}`}
                >
                  {project.status}
                </span>
              </div>
              <h3 className="text-xl font-bold text-[#e8e8f0] group-hover:text-white transition-colors">
                {project.title}
              </h3>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              {project.githubUrl && (
                <motion.a
                  href={project.githubUrl}
                  className="p-2 rounded-lg glass border border-[rgba(99,102,241,0.15)] text-[#52526b] hover:text-[#e8e8f0] hover:border-[rgba(99,102,241,0.4)] transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Github size={15} />
                </motion.a>
              )}
              {project.liveUrl && (
                <motion.a
                  href={project.liveUrl}
                  className="p-2 rounded-lg glass border border-[rgba(99,102,241,0.15)] text-[#52526b] hover:text-[#e8e8f0] hover:border-[rgba(99,102,241,0.4)] transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <ExternalLink size={15} />
                </motion.a>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-[#52526b] text-sm leading-relaxed mb-3">
            {hovered ? project.longDescription : project.description}
          </p>

          {/* Stats */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center gap-1.5 text-xs text-[#52526b]">
              <Star size={12} />
              <span>{project.stars}</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-[#52526b]">
              <GitFork size={12} />
              <span>{project.forks}</span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                style={{
                  color: `${project.accent}cc`,
                  borderColor: `${project.accent}25`,
                  background: `${project.accent}0d`,
                }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Footer CTA */}
        {project.liveUrl && (
          <div className="px-6 pb-6">
            <motion.a
              href={project.liveUrl}
              className="flex items-center gap-2 text-xs font-medium transition-all duration-200"
              style={{ color: project.accent }}
              whileHover={{ x: 4 }}
            >
              View Live Project
              <ArrowRight size={12} />
            </motion.a>
          </div>
        )}
      </motion.div>
    </motion.article>
  );
}

export function Projects() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden"
      id="projects"
    >
      <div className="absolute inset-0 mesh-gradient" />
      <div className="absolute inset-0 dot-pattern opacity-20" />

      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-4">
            Featured Work
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0] mb-4">
            Selected{" "}
            <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-[#52526b] max-w-xl mx-auto">
            A selection of projects that define how I think about software — performance, developer experience, and user delight.
          </p>
        </motion.div>

        {/* Projects grid */}
        <div className="grid grid-cols-2 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* View all CTA */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
        >
          <motion.a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3 rounded-xl glass border border-[rgba(99,102,241,0.3)] text-sm text-[#e8e8f0] hover:border-[rgba(99,102,241,0.6)] transition-colors"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
          >
            <Github size={16} />
            View All on GitHub
            <ArrowRight size={14} />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
