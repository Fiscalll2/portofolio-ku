"use client";

import { useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence, useMotionValue, useSpring } from "framer-motion";
import {
  Mail,
  Github,
  Linkedin,
  Twitter,
  Terminal,
  Send,
  ArrowRight,
  Copy,
  Check,
  ExternalLink,
} from "lucide-react";

const SOCIAL_LINKS = [
  {
    icon: <Github size={20} />,
    label: "GitHub",
    handle: "@alexchen",
    url: "https://github.com",
    color: "#e8e8f0",
    description: "See my code",
  },
  {
    icon: <Linkedin size={20} />,
    label: "LinkedIn",
    handle: "in/alexchen",
    url: "https://linkedin.com",
    color: "#0A66C2",
    description: "Connect professionally",
  },
  {
    icon: <Twitter size={20} />,
    label: "Twitter / X",
    handle: "@alexchen_dev",
    url: "https://twitter.com",
    color: "#1DA1F2",
    description: "Follow my thoughts",
  },
  {
    icon: <Mail size={20} />,
    label: "Email",
    handle: "hello@alexchen.dev",
    url: "mailto:hello@alexchen.dev",
    color: "#6366f1",
    description: "Direct message",
  },
];

const COMMANDS = [
  { key: "Ctrl+K", label: "Quick navigate", icon: <Terminal size={12} /> },
  { key: "G H", label: "Go to GitHub", icon: <Github size={12} /> },
  { key: "M E", label: "Send email", icon: <Mail size={12} /> },
  { key: "D L", label: "Download resume", icon: <ExternalLink size={12} /> },
];

function MagneticButton({
  children,
  className,
  onClick,
  href,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 15, stiffness: 200 });
  const springY = useSpring(y, { damping: 15, stiffness: 200 });

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      const rect = ref.current?.getBoundingClientRect();
      if (!rect) return;
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.4;
      const dy = (e.clientY - cy) * 0.4;
      x.set(dx);
      y.set(dy);
    },
    [x, y]
  );

  const handleMouseLeave = useCallback(() => {
    x.set(0);
    y.set(0);
  }, [x, y]);

  const Tag = href ? "a" : "button";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative"
    >
      <motion.div style={{ x: springX, y: springY }}>
        {href ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={className}
            onClick={onClick}
          >
            {children}
          </a>
        ) : (
          <button className={className} onClick={onClick}>
            {children}
          </button>
        )}
      </motion.div>
    </div>
  );
}

function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const filteredLinks = SOCIAL_LINKS.filter(
    (l) =>
      query === "" ||
      l.label.toLowerCase().includes(query.toLowerCase()) ||
      l.handle.toLowerCase().includes(query.toLowerCase())
  );

  const copyEmail = async () => {
    await navigator.clipboard.writeText("hello@alexchen.dev");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative">
      {/* Trigger */}
      <motion.button
        onClick={() => setIsOpen(true)}
        className="group flex items-center gap-3 w-full px-5 py-4 glass rounded-2xl border border-[rgba(99,102,241,0.2)] hover:border-[rgba(99,102,241,0.5)] transition-all duration-300 text-left"
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
      >
        <Terminal size={16} className="text-[#6366f1]" />
        <span className="text-[#52526b] text-sm flex-1">Search contacts and commands...</span>
        <kbd className="px-2 py-0.5 rounded-md bg-[rgba(99,102,241,0.1)] text-[#6366f1] text-xs font-mono border border-[rgba(99,102,241,0.2)]">
          ⌘K
        </kbd>
      </motion.button>

      {/* Palette modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-[#0a0a0f]/70 backdrop-blur-sm z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              className="fixed top-1/4 left-1/2 -translate-x-1/2 w-full max-w-lg z-50"
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ duration: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="glass-strong rounded-2xl border border-[rgba(99,102,241,0.3)] overflow-hidden shadow-2xl shadow-black/50 mx-4">
                {/* Search input */}
                <div className="flex items-center gap-3 px-5 py-4 border-b border-[rgba(99,102,241,0.1)]">
                  <Terminal size={16} className="text-[#6366f1] flex-shrink-0" />
                  <input
                    autoFocus
                    type="text"
                    placeholder="Search contacts, commands..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="flex-1 bg-transparent text-[#e8e8f0] text-sm placeholder:text-[#52526b] outline-none font-mono"
                  />
                  <kbd
                    className="px-2 py-0.5 rounded text-xs text-[#52526b] border border-[rgba(99,102,241,0.15)] cursor-pointer"
                    onClick={() => setIsOpen(false)}
                  >
                    Esc
                  </kbd>
                </div>

                {/* Results */}
                <div className="py-2">
                  <div className="px-5 py-2">
                    <span className="text-xs font-mono text-[#52526b] tracking-widest uppercase">
                      Connect
                    </span>
                  </div>
                  {filteredLinks.map((link, i) => (
                    <motion.a
                      key={link.label}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 px-5 py-3 hover:bg-[rgba(99,102,241,0.08)] transition-colors group"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      onClick={() => setIsOpen(false)}
                    >
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: `${link.color}20`, color: link.color }}
                      >
                        {link.icon}
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-[#e8e8f0] font-medium">{link.label}</div>
                        <div className="text-xs text-[#52526b] font-mono">{link.handle}</div>
                      </div>
                      <div className="text-xs text-[#52526b] group-hover:text-[#6366f1] transition-colors">
                        {link.description}
                      </div>
                      <ArrowRight size={12} className="text-[#52526b] group-hover:text-[#6366f1] transition-colors" />
                    </motion.a>
                  ))}

                  {/* Keyboard shortcuts */}
                  <div className="px-5 py-2 mt-2 border-t border-[rgba(99,102,241,0.1)]">
                    <span className="text-xs font-mono text-[#52526b] tracking-widest uppercase">
                      Quick Actions
                    </span>
                  </div>
                  <button
                    className="w-full flex items-center gap-4 px-5 py-3 hover:bg-[rgba(99,102,241,0.08)] transition-colors group"
                    onClick={() => { copyEmail(); setIsOpen(false); }}
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 bg-[rgba(99,102,241,0.15)] text-[#6366f1]">
                      <Copy size={16} />
                    </div>
                    <div className="flex-1 text-left">
                      <div className="text-sm text-[#e8e8f0]">Copy email address</div>
                      <div className="text-xs text-[#52526b] font-mono">hello@alexchen.dev</div>
                    </div>
                    <kbd className="text-xs text-[#52526b] font-mono">⌘ C</kbd>
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Copy feedback toast */}
      <AnimatePresence>
        {copiedEmail && (
          <motion.div
            className="fixed bottom-8 right-8 z-50 flex items-center gap-2 px-4 py-3 rounded-xl glass-strong border border-emerald-500/30 text-emerald-400 text-sm"
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
          >
            <Check size={14} />
            Email copied to clipboard!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Contact() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSending(false);
    setSent(true);
    setFormState({ name: "", email: "", message: "" });
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      className="relative py-24 px-6 overflow-hidden bg-[#0a0a0f]"
      id="contact"
    >
      {/* Background elements */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full blur-3xl opacity-10"
        style={{ background: "radial-gradient(ellipse, #6366f1, transparent)" }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block px-4 py-1.5 rounded-full glass border border-[rgba(99,102,241,0.3)] text-xs font-mono text-[#6366f1] tracking-widest uppercase mb-4">
            Get In Touch
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-[#e8e8f0] mb-4">
            Let&apos;s Build{" "}
            <span className="gradient-text">Something</span>
          </h2>
          <p className="text-[#52526b] max-w-xl mx-auto">
            Open to new opportunities, collaborations, and interesting conversations. Drop a message — I respond within 24 hours.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left: Command palette + Social links */}
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <CommandPalette />

            {/* Social links */}
            <div className="space-y-3">
              {SOCIAL_LINKS.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 glass rounded-xl border border-[rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.4)] transition-all duration-300 group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  whileHover={{ x: 4 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: `${link.color}20`, color: link.color }}
                  >
                    {link.icon}
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-medium text-[#e8e8f0]">{link.label}</div>
                    <div className="text-xs text-[#52526b] font-mono">{link.handle}</div>
                  </div>
                  <ArrowRight
                    size={14}
                    className="text-[#52526b] group-hover:text-[#6366f1] group-hover:translate-x-1 transition-all"
                  />
                </motion.a>
              ))}
            </div>

            {/* Availability card */}
            <motion.div
              className="p-5 glass rounded-2xl border border-emerald-500/20"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <motion.div
                  className="w-3 h-3 rounded-full bg-emerald-400"
                  animate={{ scale: [1, 1.4, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
                <span className="text-sm font-medium text-emerald-400">Available for new projects</span>
              </div>
              <p className="text-xs text-[#52526b] leading-relaxed">
                Currently accepting freelance and full-time opportunities. Typically available to start within 2 weeks.
              </p>
            </motion.div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <form
              onSubmit={handleSubmit}
              className="glass rounded-2xl border border-[rgba(99,102,241,0.15)] p-6 space-y-5"
            >
              <div className="space-y-2">
                <label className="text-xs font-mono text-[#52526b] uppercase tracking-widest">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formState.name}
                  onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))}
                  placeholder="John Doe"
                  className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(99,102,241,0.15)] rounded-xl px-4 py-3 text-sm text-[#e8e8f0] placeholder:text-[#52526b] outline-none focus:border-[rgba(99,102,241,0.5)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#52526b] uppercase tracking-widest">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))}
                  placeholder="john@company.com"
                  className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(99,102,241,0.15)] rounded-xl px-4 py-3 text-sm text-[#e8e8f0] placeholder:text-[#52526b] outline-none focus:border-[rgba(99,102,241,0.5)] transition-colors"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-[#52526b] uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  required
                  value={formState.message}
                  onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(99,102,241,0.15)] rounded-xl px-4 py-3 text-sm text-[#e8e8f0] placeholder:text-[#52526b] outline-none focus:border-[rgba(99,102,241,0.5)] transition-colors resize-none"
                />
              </div>

              <MagneticButton
                className={`w-full flex items-center justify-center gap-3 py-4 rounded-xl font-semibold text-sm transition-all duration-300 ${
                  sent
                    ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-400"
                    : "bg-[#6366f1] text-white hover:bg-[#4f46e5]"
                }`}
                onClick={() => {}}
              >
                {sending ? (
                  <>
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                    />
                    Sending...
                  </>
                ) : sent ? (
                  <>
                    <Check size={16} />
                    Message Sent!
                  </>
                ) : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </MagneticButton>

              <p className="text-center text-xs text-[#52526b]">
                No spam. I&apos;ll reply within 24 hours.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
