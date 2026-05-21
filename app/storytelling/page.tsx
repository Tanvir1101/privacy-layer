"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import { policyData, riskConfig, type PolicyPoint } from "@/lib/whatsapp-policy-data";

// ── Chapter Definition ─────────────────────────────────────────
const chapters = [
  {
    id: "intro",
    chapterNumber: "00",
    title: "You opened WhatsApp.",
    subtitle: "And agreed to all of this.",
    description:
      "Every time you use WhatsApp, a legal document governs everything that happens to your data. Most users have never read it. This is that document — told as a story.",
    color: "#25D366",
    bg: "rgba(37,211,102,0.05)",
    points: [] as PolicyPoint[],
  },
  {
    id: "signup",
    chapterNumber: "01",
    title: "The moment you signed up.",
    subtitle: "You handed over more than your phone number.",
    description:
      "Creating a WhatsApp account seems simple — enter your number, verify, done. But in that moment, a chain of data agreements was quietly set in motion.",
    color: "#FF4C4C",
    bg: "rgba(255,76,76,0.05)",
    points: policyData.filter((p) => p.trigger === "signup"),
  },
  {
    id: "messaging",
    chapterNumber: "02",
    title: "Every message you send.",
    subtitle: "Some are protected. Some aren't.",
    description:
      "End-to-end encryption protects your personal chats. But the moment you message a business, the rules change completely — and most users don't know the difference.",
    color: "#FFD700",
    bg: "rgba(255,215,0,0.05)",
    points: policyData.filter((p) => p.trigger === "messaging"),
  },
  {
    id: "payments",
    chapterNumber: "03",
    title: "The moment you pay.",
    subtitle: "Financial data enters the picture.",
    description:
      "WhatsApp Pay is convenient. But the moment you initiate a transaction, a new category of your most sensitive data — financial — becomes part of WhatsApp's data ecosystem.",
    color: "#FF4C4C",
    bg: "rgba(255,76,76,0.05)",
    points: policyData.filter((p) => p.trigger === "payments"),
  },
  {
    id: "channels",
    chapterNumber: "04",
    title: "When you go public.",
    subtitle: "Channels and Status work differently.",
    description:
      "The moment you step outside private messaging into Channels or Status, encryption disappears. You're broadcasting — and WhatsApp, advertisers, and the world can see.",
    color: "#128C7E",
    bg: "rgba(18,140,126,0.05)",
    points: policyData.filter((p) => p.trigger === "channels"),
  },
  {
    id: "support",
    chapterNumber: "05",
    title: "When you ask for help.",
    subtitle: "Support conversations are stored.",
    description:
      "Reaching out to WhatsApp support feels private. But everything you share — message copies, account details, your issue — becomes part of a stored record.",
    color: "#9B59B6",
    bg: "rgba(155,89,182,0.05)",
    points: policyData.filter((p) => p.trigger === "support"),
  },
  {
    id: "conclusion",
    chapterNumber: "06",
    title: "This is the full picture.",
    subtitle: "Now you know what you agreed to.",
    description:
      "That's the complete WhatsApp privacy policy — told in plain language, at the moments that matter. This is what every privacy policy should feel like.",
    color: "#25D366",
    bg: "rgba(37,211,102,0.05)",
    points: [] as PolicyPoint[],
  },
];

// ── Story Policy Card ──────────────────────────────────────────
function StoryPolicyCard({
  point,
  index,
}: {
  point: PolicyPoint;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const config = riskConfig[point.riskLevel];

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={`glass corner-glow rounded-2xl overflow-hidden transition-all duration-300 ${config.className}`}
    >
      {/* Color bar */}
      <div className="h-0.5 w-full" style={{ background: config.color }} />

      <div className="p-5">
        <div className="flex items-start gap-3 mb-3">
          <span className="text-2xl">{point.emoji}</span>
          <div className="flex-1">
            <div
              className="text-xs font-bold uppercase tracking-wider mb-1"
              style={{ color: config.color }}
            >
              {config.label}
            </div>
            <h4 className="text-white font-bold text-sm leading-snug">
              {point.title}
            </h4>
          </div>
        </div>

        {/* Summary — always visible */}
        <p className="text-white/70 text-sm leading-relaxed mb-3">
          {point.summary}
        </p>

        {/* Expand for meaning */}
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center gap-1.5 text-xs font-medium transition-colors duration-200"
          style={{ color: `${config.color}80` }}
        >
          <span>{expanded ? "Show less" : "What does this mean for me?"}</span>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-3 h-3" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div
                className="mt-3 pt-3 border-t text-xs text-white/60 leading-relaxed"
                style={{ borderColor: `${config.color}20` }}
              >
                {point.meaning}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Chapter Block ──────────────────────────────────────────────
function ChapterBlock({
  chapter,
  index,
}: {
  chapter: (typeof chapters)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const isIntroOrConclusion =
    chapter.id === "intro" || chapter.id === "conclusion";

  return (
    <div ref={ref} className="min-h-screen flex flex-col justify-center py-24">
      {/* Chapter header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="mb-12"
      >
        {/* Chapter number */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex items-center gap-3 mb-6"
        >
          <div
            className="text-6xl font-black opacity-20 select-none"
            style={{ color: chapter.color }}
          >
            {chapter.chapterNumber}
          </div>
          <div
            className="h-px flex-1 opacity-20"
            style={{ background: chapter.color }}
          />
        </motion.div>

        {/* Title */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl md:text-5xl font-black text-white mb-3 leading-tight"
        >
          {chapter.title}
        </motion.h2>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-lg font-medium mb-4"
          style={{ color: chapter.color }}
        >
          {chapter.subtitle}
        </motion.p>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-white/60 text-base leading-relaxed max-w-2xl"
        >
          {chapter.description}
        </motion.p>
      </motion.div>

      {/* Policy points for this chapter */}
      {chapter.points.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {chapter.points.map((point, i) => (
            <StoryPolicyCard key={point.id} point={point} index={i} />
          ))}
        </motion.div>
      )}

      {/* Intro special content */}
      {chapter.id === "intro" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col items-center gap-4 mt-8"
        >
          <div className="glass rounded-2xl p-6 border border-wa-green/20 max-w-lg text-center">
            <div className="text-4xl mb-3">📖</div>
            <p className="text-white/60 text-sm leading-relaxed">
              Scroll down to read WhatsApp's privacy policy as it was
              meant to be read — chapter by chapter, moment by moment,
              in plain human language.
            </p>
          </div>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-white/30 text-xs"
          >
            <span>Scroll to begin</span>
            <ChevronDown className="w-4 h-4" />
          </motion.div>
        </motion.div>
      )}

      {/* Conclusion special content */}
      {chapter.id === "conclusion" && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col gap-6 mt-4"
        >
          {/* Stats recap */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "14", label: "Policy points", color: "#25D366" },
              { value: "4", label: "High risk items", color: "#FF4C4C" },
              { value: "5", label: "Medium risk items", color: "#FFD700" },
              { value: "5", label: "Low risk items", color: "#25D366" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.6 + i * 0.1 }}
                className="glass rounded-xl p-4 text-center"
              >
                <div
                  className="text-2xl font-black mb-1"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </div>
                <div className="text-white/40 text-xs">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Final message */}
          <div className="glass rounded-2xl p-8 border border-wa-green/20 text-center">
            <div className="text-4xl mb-4">💡</div>
            <h3 className="text-white font-black text-2xl mb-3">
              This is what{" "}
              <span className="text-gradient">Privacy Layers</span> does.
            </h3>
            <p className="text-white/60 leading-relaxed max-w-xl mx-auto text-sm">
              Instead of a 2,500-word document nobody reads, Privacy Layers
              delivers policy information as moments — contextual, visual,
              human. The same legal content. A completely different experience.
            </p>
          </div>
        </motion.div>
      )}
    </div>
  );
}

// ── Progress Indicator ─────────────────────────────────────────
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-0.5 z-50 origin-left"
      style={{
        scaleX,
        background: "linear-gradient(90deg, #25D366, #128C7E)",
      }}
    />
  );
}

// ── Chapter Nav Dots ───────────────────────────────────────────
function ChapterNav({ active }: { active: number }) {
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
      {chapters.map((chapter, i) => (
        <div
          key={chapter.id}
          className="flex items-center gap-2 group cursor-pointer"
          onClick={() => {
            document
              .getElementById(`chapter-${i}`)
              ?.scrollIntoView({ behavior: "smooth" });
          }}
        >
          {/* Label — shown on hover */}
          <div className="hidden group-hover:block glass rounded-lg px-2 py-1 text-xs text-white/60 whitespace-nowrap">
            {chapter.title.slice(0, 20)}...
          </div>
          <motion.div
            animate={{
              scale: active === i ? 1.4 : 1,
              opacity: active === i ? 1 : 0.4,
            }}
            transition={{ duration: 0.2 }}
            className="w-2 h-2 rounded-full"
            style={{
              background: active === i ? chapter.color : "rgba(255,255,255,0.3)",
              boxShadow: active === i ? `0 0 8px ${chapter.color}` : "none",
            }}
          />
        </div>
      ))}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────
export default function StorytellingPage() {
  const [activeChapter, setActiveChapter] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative overflow-hidden">
      <HeroBackground />
      <ScrollProgress />
      <ChapterNav active={activeChapter} />

      {/* Page Header */}
      <div className="relative z-10 pt-24 pb-8 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-green/30 text-wa-green text-sm font-medium mb-6">
            <BookOpen className="w-4 h-4" />
            Scroll Storytelling
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-4">
            The policy,
            <br />
            <span className="text-gradient">told as a story.</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Scroll through WhatsApp's entire privacy policy — broken into
            chapters by the moments in your app journey where each part
            actually applies to you.
          </p>
        </motion.div>
      </div>

      {/* Chapters */}
      <div ref={containerRef} className="relative z-10 max-w-4xl mx-auto px-6">
        {chapters.map((chapter, i) => (
          <div
            key={chapter.id}
            id={`chapter-${i}`}
          >
            <ChapterBlock
              chapter={chapter}
              index={i}
            />

            {/* Chapter divider */}
            {i < chapters.length - 1 && (
              <div className="flex items-center gap-4 py-4 opacity-20">
                <div className="flex-1 h-px bg-white/20" />
                <ChevronDown className="w-4 h-4 text-white/40" />
                <div className="flex-1 h-px bg-white/20" />
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Bottom CTA */}
      <div className="relative z-10 text-center py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-white/40 text-sm mb-4">
            Ready to see everything combined into one unified solution?
          </p>
          <a
            href="/solution"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green text-base"
          >
            See Privacy Layers Solution →
          </a>
        </motion.div>
      </div>
    </div>
  );
}