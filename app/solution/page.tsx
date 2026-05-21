"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Shield,
  Layers,
  Zap,
  Eye,
  MessageCircle,
  CreditCard,
  Building2,
  UserCheck,
  CheckCircle,
  ArrowRight,
  Sparkles,
  Lock,
  AlertTriangle,
  Info,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import { byTrigger, riskConfig } from "@/lib/whatsapp-policy-data";
import Link from "next/link";

// ── Simulated App Journey ──────────────────────────────────────
const journeySteps = [
  {
    id: "signup",
    icon: UserCheck,
    label: "Sign Up",
    action: "Creating your account",
    color: "#25D366",
    moment:
      "Before your account is created, only the policy points relevant to registration appear.",
  },
  {
    id: "messaging",
    icon: MessageCircle,
    label: "Send Message",
    action: "Messaging a business",
    color: "#FFD700",
    moment:
      "The moment you message a business, the data-sharing policy appears — right then, not buried in settings.",
  },
  {
    id: "payments",
    icon: CreditCard,
    label: "Make Payment",
    action: "Sending money",
    color: "#FF4C4C",
    moment:
      "Before any transaction, the payments policy surfaces — with a clear risk level and plain language explanation.",
  },
  {
    id: "channels",
    icon: Building2,
    label: "Join Channel",
    action: "Subscribing to a channel",
    color: "#128C7E",
    moment:
      "When you step into public Channels, the public data policy appears — because the rules just changed.",
  },
];

// ── Moment Card ────────────────────────────────────────────────
function MomentCard({ stepId, color }: { stepId: string; color: string }) {
  const trigger = stepId as "signup" | "messaging" | "payments" | "channels";
  const points = byTrigger(trigger).slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="glass rounded-2xl overflow-hidden border"
      style={{ borderColor: `${color}30` }}
    >
      {/* Header */}
      <div
        className="px-5 py-3 flex items-center gap-2"
        style={{ background: `${color}12` }}
      >
        <div
          className="w-2 h-2 rounded-full animate-pulse"
          style={{ background: color }}
        />
        <span
          className="text-xs font-bold uppercase tracking-wider"
          style={{ color }}
        >
          Privacy Layers — Moment Triggered
        </span>
      </div>

      <div className="p-5 flex flex-col gap-3">
        {points.map((point, i) => {
          const config = riskConfig[point.riskLevel];
          return (
            <div
              key={point.id}
              className="rounded-xl p-4"
              style={{
                background: config.bg,
                border: `1px solid ${config.border}`,
              }}
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="text-lg">{point.emoji}</span>
                <span
                  className="text-xs font-bold uppercase tracking-wider"
                  style={{ color: config.color }}
                >
                  {config.label}
                </span>
              </div>
              <p className="text-white/80 text-sm font-medium leading-snug mb-1">
                {point.title}
              </p>
              <p className="text-white/50 text-xs leading-relaxed">
                {point.summary}
              </p>
            </div>
          );
        })}

        {/* Action buttons */}
        <div className="flex gap-2 mt-1">
          <button className="flex-1 py-2.5 rounded-xl border border-white/10 text-white/40 text-xs font-medium hover:border-white/20 transition-colors">
            Read Full Policy
          </button>
          <button
            className="flex-1 py-2.5 rounded-xl text-black text-xs font-bold transition-colors"
            style={{ background: color }}
          >
            I Understand →
          </button>
        </div>
      </div>
    </motion.div>
  );
}

// ── Journey Demo ───────────────────────────────────────────────
function JourneyDemo() {
  const [activeStep, setActiveStep] = useState<string | null>(null);

  return (
    <div className="glass rounded-2xl p-6 border border-wa-green/20">
      <div className="text-xs text-white/40 uppercase tracking-wider mb-6 font-medium">
        Interactive Demo — Tap an action to see Privacy Layers in action
      </div>

      {/* App journey steps */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {journeySteps.map((step) => (
          <motion.button
            key={step.id}
            onClick={() =>
              setActiveStep(activeStep === step.id ? null : step.id)
            }
            whileTap={{ scale: 0.97 }}
            className="flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200 text-center"
            style={
              activeStep === step.id
                ? {
                    background: `${step.color}15`,
                    borderColor: `${step.color}50`,
                  }
                : {
                    background: "rgba(255,255,255,0.03)",
                    borderColor: "rgba(255,255,255,0.08)",
                  }
            }
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200"
              style={{
                background:
                  activeStep === step.id
                    ? `${step.color}25`
                    : "rgba(255,255,255,0.05)",
              }}
            >
              <step.icon
                className="w-5 h-5 transition-colors duration-200"
                style={{
                  color:
                    activeStep === step.id
                      ? step.color
                      : "rgba(255,255,255,0.3)",
                }}
              />
            </div>
            <div>
              <div
                className="text-xs font-bold transition-colors duration-200"
                style={{
                  color:
                    activeStep === step.id ? "white" : "rgba(255,255,255,0.4)",
                }}
              >
                {step.label}
              </div>
              <div className="text-white/25 text-xs mt-0.5">{step.action}</div>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Moment description */}
      <AnimatePresence mode="wait">
        {activeStep ? (
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="flex flex-col gap-4"
          >
            {/* Context message */}
            <div className="flex items-start gap-3 p-4 rounded-xl bg-white/5 border border-white/10">
              <Zap
                className="w-4 h-4 shrink-0 mt-0.5"
                style={{
                  color:
                    journeySteps.find((s) => s.id === activeStep)?.color ||
                    "#25D366",
                }}
              />
              <p className="text-white/60 text-sm leading-relaxed">
                {journeySteps.find((s) => s.id === activeStep)?.moment}
              </p>
            </div>

            {/* Policy moment card */}
            <MomentCard
              stepId={activeStep}
              color={
                journeySteps.find((s) => s.id === activeStep)?.color ||
                "#25D366"
              }
            />
          </motion.div>
        ) : (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center justify-center py-8 text-white/20 text-sm"
          >
            ↑ Tap any action above to see the moment-based policy
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ── Principles ─────────────────────────────────────────────────
const principles = [
  {
    icon: Zap,
    title: "Moment-Based Delivery",
    color: "#25D366",
    description:
      "Policy information appears exactly when it becomes relevant — not before, not buried in settings. The right information at the right moment.",
  },
  {
    icon: Eye,
    title: "Visual Risk Hierarchy",
    color: "#FF4C4C",
    description:
      "Every policy point is color-coded by risk level. High risk is immediately visible. Low risk stays quiet. Users naturally focus on what matters.",
  },
  {
    icon: Layers,
    title: "Progressive Disclosure",
    color: "#FFD700",
    description:
      "Three levels of depth — a one-sentence summary, a plain-language explanation, and the full legal text. Users read as deep as they want.",
  },
  {
    icon: UserCheck,
    title: "Active Acknowledgment",
    color: "#128C7E",
    description:
      "No blind checkboxes. Users actively confirm they understand each key point — turning legal compliance into genuine informed consent.",
  },
  {
    icon: Shield,
    title: "Personal Relevance",
    color: "#9B59B6",
    description:
      "Only show policy points that apply to how a user actually uses the app. Abstract policies become personal — and personal policies get read.",
  },
  {
    icon: Sparkles,
    title: "Minimal Navigation",
    color: "#E67E22",
    description:
      "Less is more. Users see only what they need, when they need it. No drowning in 2,500 words. No hunting through settings for answers.",
  },
];

// ── Before After ───────────────────────────────────────────────
function BeforeAfterRow({
  before,
  after,
  index,
}: {
  before: string;
  after: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="grid grid-cols-2 gap-4"
    >
      <div className="flex items-start gap-3 p-4 rounded-xl bg-risk-high/8 border border-risk-high/20">
        <AlertTriangle className="w-4 h-4 text-risk-high shrink-0 mt-0.5" />
        <p className="text-white/60 text-sm leading-relaxed">{before}</p>
      </div>
      <div className="flex items-start gap-3 p-4 rounded-xl bg-wa-green/8 border border-wa-green/20">
        <CheckCircle className="w-4 h-4 text-wa-green shrink-0 mt-0.5" />
        <p className="text-white/60 text-sm leading-relaxed">{after}</p>
      </div>
    </motion.div>
  );
}

const comparisons = [
  {
    before: "2,500 words shown all at once before you can use the app",
    after: "Only relevant policy points shown at the moment they apply",
  },
  {
    before: "Dense legal language written by lawyers for lawyers",
    after: "Three-level reading — summary, meaning, legal text",
  },
  {
    before: "One checkbox to agree to everything blindly",
    after: "Active acknowledgment of each key point individually",
  },
  {
    before:
      "Same policy shown to every user regardless of how they use the app",
    after: "Personalised to each user's actual usage and risk profile",
  },
  {
    before: "No visual difference between critical and routine clauses",
    after: "Color-coded risk levels — High, Medium, Low instantly visible",
  },
];

// ── Page ───────────────────────────────────────────────────────
export default function SolutionPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <HeroBackground />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-green/30 text-wa-green text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            The Unified Solution
          </div>
          <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight">
            Introducing
            <br />
            <span className="text-gradient">Privacy Layers.</span>
          </h1>
          <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            A moment-based, emotionally intelligent privacy policy system. The
            same legal content — a completely different human experience.
          </p>
        </motion.div>

        {/* Core Idea Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-wa-green/30 mb-16 text-center"
        >
          <Lock className="w-10 h-10 text-wa-green mx-auto mb-4" />
          <h2 className="text-2xl font-black text-white mb-4">The Core Idea</h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-3xl mx-auto">
            Privacy policy is never shown as a{" "}
            <span className="text-risk-high font-medium">document</span>. It's
            delivered as{" "}
            <span className="text-wa-green font-medium">moments</span> — small,
            contextual, visual cards that appear exactly when a policy point
            becomes relevant to what the user is doing right now.
          </p>
        </motion.div>

        {/* Interactive Journey Demo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-black text-white text-center mb-3">
            Experience it yourself
          </h2>
          <p className="text-white/40 text-sm text-center mb-8">
            This is what Privacy Layers looks like inside a WhatsApp-like app
          </p>
          <JourneyDemo />
        </motion.div>

        {/* 6 Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-black text-white text-center mb-3">
            The 6 design principles
          </h2>
          <p className="text-white/40 text-sm text-center mb-8">
            Every decision in Privacy Layers is built on one of these
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {principles.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="glass corner-glow glass-hover rounded-2xl p-6"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${p.color}18` }}
                >
                  <p.icon className="w-5 h-5" style={{ color: p.color }} />
                </div>
                <h3 className="text-white font-bold mb-2">{p.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {p.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Before vs After */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-black text-white text-center mb-8">
            Before vs After
          </h2>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-risk-high" />
              <span className="text-white font-bold text-sm">
                Current State
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-wa-green" />
              <span className="text-white font-bold text-sm">
                Privacy Layers
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            {comparisons.map((c, i) => (
              <BeforeAfterRow
                key={i}
                before={c.before}
                after={c.after}
                index={i}
              />
            ))}
          </div>
        </motion.div>

        {/* Final Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-10 border border-wa-green/30 text-center mb-16"
          style={{
            background:
              "linear-gradient(135deg, rgba(37,211,102,0.05), rgba(18,140,126,0.05))",
          }}
        >
          <Sparkles className="w-12 h-12 text-wa-green mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
            Privacy policies don't need to change.
            <br />
            <span className="text-gradient">The experience does.</span>
          </h2>
          <p className="text-white/60 text-base leading-relaxed max-w-2xl mx-auto mb-8">
            Privacy Layers doesn't require companies to rewrite their legal
            documents. It's a design system that wraps around existing policy
            content and transforms how it's delivered — making the invisible
            visible, the complex simple, and the ignored impossible to miss.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/problem"
              className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-medium hover:border-wa-green/40 hover:text-wa-green transition-all duration-200"
            >
              ← Revisit the Problem
            </a>
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>

        {/* Credit */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-white/20 text-sm"
        >
          Built as a UX/UI case study — WhatsApp Privacy Policy · Web Platform ·
          Privacy Layers Design System
        </motion.div>
      </div>
    </div>
  );
}
