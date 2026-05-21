"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ScrollText,
  CheckSquare,
  Bell,
  AlertCircle,
  X,
  ChevronDown,
  AlertTriangle,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";

// ── Types ──────────────────────────────────────────────────────
type PatternKey = "underscroll" | "checkbox" | "popup" | "icon";

interface Pattern {
  key: PatternKey;
  icon: React.ElementType;
  title: string;
  subtitle: string;
  color: string;
  usabilityScore: number;
  problems: string[];
  usedBy: string[];
  demo: React.ReactNode;
}

// ── Demos ──────────────────────────────────────────────────────

function UnderscrollDemo() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canProceed, setCanProceed] = useState(false);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const progress = el.scrollTop / (el.scrollHeight - el.clientHeight);
    setScrollProgress(progress);
    if (progress > 0.95) setCanProceed(true);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="text-xs text-white/40 mb-1">
        You must scroll through the entire policy to continue
      </div>
      <div
        onScroll={handleScroll}
        className="h-40 overflow-y-auto rounded-xl bg-white/5 border border-white/10 p-4 text-xs text-white/50 leading-6 scroll-smooth"
      >
        <p className="font-bold text-white/70 mb-2">WhatsApp Privacy Policy</p>
        {Array(8)
          .fill(null)
          .map((_, i) => (
            <p key={i} className="mb-2">
              We are one of the Meta Companies. We share information across the
              Meta family of companies to provide, improve, and support our
              Services. We collect information you provide when you register,
              use, or purchase our Services. Your phone number, profile name and
              photo are used to create your WhatsApp account. We process your
              data based on legitimate interests to improve WhatsApp and protect
              users.
            </p>
          ))}
        <p className="text-wa-green text-center font-bold mt-2">
          — End of Policy —
        </p>
      </div>

      {/* Progress bar */}
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-wa-green"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>
      <div className="text-xs text-white/30 text-right">
        {Math.round(scrollProgress * 100)}% read
      </div>

      <button
        disabled={!canProceed}
        className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
          canProceed
            ? "bg-wa-green text-black shadow-glow-green"
            : "bg-white/5 text-white/20 cursor-not-allowed"
        }`}
      >
        {canProceed ? "Continue →" : "Scroll to unlock"}
      </button>
    </div>
  );
}

function CheckboxDemo() {
  const [checked, setChecked] = useState(false);

  return (
    <div className="flex flex-col gap-4">
      <div className="text-xs text-white/40 mb-1">
        Standard sign-up form with policy checkbox
      </div>
      <div className="flex flex-col gap-3">
        <input
          className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-wa-green/50 transition-colors"
          placeholder="Phone number"
        />
        <input
          className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-wa-green/50 transition-colors"
          placeholder="Full name"
        />
      </div>

      <label className="flex items-start gap-3 cursor-pointer group">
        <div
          onClick={() => setChecked(!checked)}
          className={`mt-0.5 w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200 ${
            checked
              ? "bg-wa-green border-wa-green"
              : "border-white/20 group-hover:border-white/40"
          }`}
        >
          {checked && (
            <motion.svg
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-3 h-3 text-black"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={3}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </motion.svg>
          )}
        </div>
        <span className="text-xs text-white/50 leading-relaxed">
          I have read and agree to the{" "}
          <span className="text-wa-green underline cursor-pointer">
            Privacy Policy
          </span>{" "}
          and{" "}
          <span className="text-wa-green underline cursor-pointer">
            Terms of Service
          </span>
        </span>
      </label>

      <button
        disabled={!checked}
        className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
          checked
            ? "bg-wa-green text-black shadow-glow-green"
            : "bg-white/5 text-white/20 cursor-not-allowed"
        }`}
      >
        Create Account
      </button>

      {checked && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs text-risk-high/70 text-center"
        >
          ⚠️ Did you actually read it?
        </motion.p>
      )}
    </div>
  );
}

function PopupDemo() {
  const [open, setOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);

  return (
    <div className="flex flex-col gap-3 relative">
      <div className="text-xs text-white/40 mb-1">
        Policy popup triggered before a key action
      </div>

      <div className="glass rounded-xl p-4 flex flex-col gap-3">
        <div className="text-sm text-white/70 font-medium">
          WhatsApp Payment
        </div>
        <div className="flex justify-between text-xs text-white/40">
          <span>Send to: John Doe</span>
          <span className="text-wa-green font-bold">৳ 500.00</span>
        </div>
        <button
          onClick={() => {
            setOpen(true);
            setAccepted(false);
          }}
          className="w-full py-2.5 rounded-xl bg-wa-green text-black text-sm font-bold"
        >
          Send Payment
        </button>
      </div>

      <AnimatePresence>
        {open && !accepted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute inset-0 z-10 flex items-center justify-center"
            style={{
              background: "rgba(10,15,10,0.85)",
              backdropFilter: "blur(8px)",
              borderRadius: "16px",
            }}
          >
            <div className="glass rounded-2xl p-5 mx-2 border border-wa-green/20 w-full">
              <div className="flex justify-between items-start mb-3">
                <span className="text-wa-green text-xs font-bold uppercase tracking-wider">
                  Before You Pay
                </span>
                <button onClick={() => setOpen(false)}>
                  <X className="w-4 h-4 text-white/40" />
                </button>
              </div>
              <p className="text-white/70 text-xs leading-relaxed mb-4">
                By sending this payment, WhatsApp will collect your{" "}
                <span className="text-risk-high font-medium">
                  payment method, transaction amount, and account details
                </span>
                . This data is stored and processed under WhatsApp's payments
                privacy policy.
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setOpen(false)}
                  className="flex-1 py-2 rounded-xl border border-white/10 text-white/50 text-xs"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setAccepted(true);
                    setOpen(false);
                  }}
                  className="flex-1 py-2 rounded-xl bg-wa-green text-black text-xs font-bold"
                >
                  I Understand
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {accepted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center text-xs text-wa-green py-2"
        >
          ✓ Payment sent — policy acknowledged
        </motion.div>
      )}
    </div>
  );
}

function IconDemo() {
  const [activeIcon, setActiveIcon] = useState<string | null>(null);

  const icons = [
    {
      id: "data",
      label: "Data Sharing",
      color: "#FF4C4C",
      tip: "Your data is shared with Meta and its family of companies.",
    },
    {
      id: "encrypt",
      label: "Encryption",
      color: "#25D366",
      tip: "Personal messages are end-to-end encrypted. Only you and your recipient can read them.",
    },
    {
      id: "payment",
      label: "Payments",
      color: "#FFD700",
      tip: "Payment data including your transaction amounts and method are collected and stored.",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <div className="text-xs text-white/40 mb-1">
        Tap the exclamation icons to reveal policy details
      </div>
      <div className="flex flex-col gap-3">
        {icons.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between glass rounded-xl px-4 py-3"
          >
            <span className="text-sm text-white/70">{item.label}</span>
            <div className="relative">
              <button
                onClick={() =>
                  setActiveIcon(activeIcon === item.id ? null : item.id)
                }
                className="w-6 h-6 rounded-full flex items-center justify-center transition-all duration-200"
                style={{
                  background: `${item.color}20`,
                  border: `1px solid ${item.color}50`,
                }}
              >
                <AlertCircle
                  className="w-3.5 h-3.5"
                  style={{ color: item.color }}
                />
              </button>

              <AnimatePresence>
                {activeIcon === item.id && (
                  <motion.div
                    initial={{ opacity: 0, y: 5, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    className="absolute right-0 bottom-8 w-52 glass rounded-xl p-3 border text-xs text-white/70 leading-relaxed z-10"
                    style={{ borderColor: `${item.color}40` }}
                  >
                    {item.tip}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Pattern Data ───────────────────────────────────────────────
const patterns: Pattern[] = [
  {
    key: "underscroll",
    icon: ScrollText,
    title: "Underscroll",
    subtitle: "Force-scroll before proceeding",
    color: "#FF4C4C",
    usabilityScore: 25,
    problems: [
      "Users scroll without reading",
      "Frustrating and time-consuming",
      "Creates negative first impression",
      "No comprehension guarantee",
    ],
    usedBy: ["App stores", "Banking apps", "Legal agreements"],
    demo: <UnderscrollDemo />,
  },
  {
    key: "checkbox",
    icon: CheckSquare,
    title: "Checkbox",
    subtitle: "Agree before submitting a form",
    color: "#FFD700",
    usabilityScore: 35,
    problems: [
      "One-click blind agreement",
      "Policy is hidden behind a link",
      "No indication of what's important",
      "Legally valid but ethically weak",
    ],
    usedBy: ["WhatsApp sign-up", "Most web forms", "App onboarding"],
    demo: <CheckboxDemo />,
  },
  {
    key: "popup",
    icon: Bell,
    title: "Popup",
    subtitle: "Policy shown before confirming action",
    color: "#25D366",
    usabilityScore: 60,
    problems: [
      "Often dismissed without reading",
      "Can feel interruptive",
      "Wall of text inside popup",
      "No visual hierarchy inside",
    ],
    usedBy: [
      "WhatsApp policy updates",
      "GDPR consent banners",
      "Cookie notices",
    ],
    demo: <PopupDemo />,
  },
  {
    key: "icon",
    icon: AlertCircle,
    title: "Exclamatory Icon",
    subtitle: "Icon reveals policy on tap",
    color: "#128C7E",
    usabilityScore: 55,
    problems: [
      "Easy to miss or ignore",
      "No urgency communicated",
      "Users don't know what it means",
      "Inconsistent across platforms",
    ],
    usedBy: [
      "Settings pages",
      "Form field hints",
      "Data collection disclosures",
    ],
    demo: <IconDemo />,
  },
];

// ── Usability Score Bar ────────────────────────────────────────
function UsabilityBar({ score, color }: { score: number; color: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="flex items-center gap-3">
      <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${score}%` } : {}}
          transition={{ duration: 1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ background: color }}
        />
      </div>
      <span className="text-sm font-bold w-10 text-right" style={{ color }}>
        {score}%
      </span>
    </div>
  );
}

// ── Pattern Card ───────────────────────────────────────────────
function PatternCard({ pattern, index }: { pattern: Pattern; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass corner-glow rounded-2xl overflow-hidden"
      style={{ borderColor: `${pattern.color}20` }}
    >
      {/* Card Header */}
      <div className="p-6 border-b border-white/5">
        <div className="flex items-start justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: `${pattern.color}18` }}
          >
            <pattern.icon
              className="w-5 h-5"
              style={{ color: pattern.color }}
            />
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{
              background: `${pattern.color}18`,
              color: pattern.color,
            }}
          >
            Current Pattern
          </div>
        </div>

        <h3 className="text-white font-bold text-xl mb-1">{pattern.title}</h3>
        <p className="text-white/40 text-sm">{pattern.subtitle}</p>

        {/* Usability Score */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-white/40 mb-2">
            <span>Usability Score</span>
            <span>out of 100</span>
          </div>
          <UsabilityBar score={pattern.usabilityScore} color={pattern.color} />
        </div>
      </div>

      {/* Interactive Demo */}
      <div className="p-6 border-b border-white/5">
        <div className="text-xs text-white/30 uppercase tracking-wider mb-4 font-medium">
          Live Demo
        </div>
        {pattern.demo}
      </div>

      {/* Expandable Problems */}
      <div className="p-6">
        <button
          onClick={() => setExpanded(!expanded)}
          className="flex items-center justify-between w-full text-left"
        >
          <span className="text-sm font-medium text-white/60">
            Why this fails
          </span>
          <motion.div
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-4 h-4 text-white/40" />
          </motion.div>
        </button>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-4 flex flex-col gap-2">
                {pattern.problems.map((problem, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-2 text-xs text-white/50"
                  >
                    <AlertTriangle
                      className="w-3 h-3 mt-0.5 shrink-0"
                      style={{ color: pattern.color }}
                    />
                    {problem}
                  </div>
                ))}
                <div className="mt-3 pt-3 border-t border-white/5">
                  <div className="text-xs text-white/30 mb-2">Used by:</div>
                  <div className="flex flex-wrap gap-2">
                    {pattern.usedBy.map((name, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 rounded-lg text-xs"
                        style={{
                          background: `${pattern.color}10`,
                          color: `${pattern.color}90`,
                        }}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

// ── Page ───────────────────────────────────────────────────────
export default function CurrentPage() {
  return (
    <div className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <HeroBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-dark/50 text-wa-dark text-sm font-medium mb-6">
            <ScrollText className="w-4 h-4" />
            Current State
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            How policies are
            <br />
            <span className="text-gradient">currently presented</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            There are 4 common patterns used today to present privacy policies.
            Each has a different placement, interaction, and usability score —
            but all of them{" "}
            <span className="text-white font-medium">
              share the same core problem.
            </span>
          </p>
        </motion.div>

        {/* Pattern Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {patterns.map((pattern, i) => (
            <PatternCard key={pattern.key} pattern={pattern} index={i} />
          ))}
        </div>

        {/* Summary Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-risk-high/20 mb-16"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-risk-high/10 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-5 h-5 text-risk-high" />
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-3">
                The Shared Core Problem
              </h3>
              <p className="text-white/60 leading-relaxed">
                All 4 patterns treat privacy policy as a{" "}
                <span className="text-white font-medium">gate to pass</span>,
                not information to understand. They focus on getting the user's
                legal agreement — not their genuine comprehension. The result?
                Users click through on autopilot, and companies get consent
                without communication.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Next CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-white/40 text-sm mb-4">
            Now let's break down WhatsApp's actual policy by risk level
          </p>
          <a
            href="/breakdown"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
          >
            See Risk Breakdown →
          </a>
        </motion.div>
      </div>
    </div>
  );
}
