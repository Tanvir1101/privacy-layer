"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  CheckSquare,
  Brain,
  ShieldCheck,
  XCircle,
  CheckCircle,
  RotateCcw,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";

// ── Old Checkbox Demo ──────────────────────────────────────────
function OldConsentDemo({
  onComplete,
}: {
  onComplete: (result: "blind") => void;
}) {
  const [checked, setChecked] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    setSubmitted(true);
    setTimeout(() => onComplete("blind"), 800);
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="glass rounded-2xl p-6 border border-risk-high/20">
        <div className="text-xs text-white/40 uppercase tracking-wider mb-4 font-medium">
          Current Approach
        </div>

        <div className="flex flex-col gap-3 mb-4">
          <input
            className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none"
            placeholder="Phone number"
            readOnly
          />
          <input
            className="px-3 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white text-sm outline-none"
            placeholder="Your name"
            readOnly
          />
        </div>

        <label className="flex items-start gap-3 cursor-pointer group mb-4">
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
            <span className="text-wa-green underline">Privacy Policy</span> and{" "}
            <span className="text-wa-green underline">Terms of Service</span>
          </span>
        </label>

        <button
          disabled={!checked || submitted}
          onClick={handleSubmit}
          className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
            checked && !submitted
              ? "bg-risk-high/80 text-white"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          }`}
        >
          {submitted ? "Processing..." : "Create Account"}
        </button>
      </div>

      <div className="flex items-start gap-3 p-4 rounded-xl bg-risk-high/8 border border-risk-high/20">
        <XCircle className="w-4 h-4 text-risk-high shrink-0 mt-0.5" />
        <p className="text-xs text-white/60 leading-relaxed">
          User clicked agree without reading anything. They have no idea
          WhatsApp shares their data with Meta, or that businesses can access
          their chats.
        </p>
      </div>
    </div>
  );
}

// ── New Consent Demo ───────────────────────────────────────────
const questions = [
  {
    id: "meta",
    question:
      "WhatsApp shares your data with Facebook, Instagram and other Meta companies. Do you understand this?",
    riskColor: "#FF4C4C",
    riskLabel: "High Risk",
    detail:
      "This includes your phone number, usage patterns, and interaction data — even if you don't have a Facebook account.",
  },
  {
    id: "business",
    question:
      "When you message a business on WhatsApp, that conversation may be read by Meta or third-party services. Do you understand this?",
    riskColor: "#FF4C4C",
    riskLabel: "High Risk",
    detail:
      "Businesses can give third parties full access to read, store and manage your chats with them.",
  },
  {
    id: "tracking",
    question:
      "WhatsApp tracks how you use the app — which features you use, how often, and for how long. Do you understand this?",
    riskColor: "#FFD700",
    riskLabel: "Medium Risk",
    detail:
      "This behavioral data helps WhatsApp improve features but also builds a profile of your usage habits.",
  },
  {
    id: "encryption",
    question:
      "Your personal messages and calls are end-to-end encrypted — not even WhatsApp can read them. Do you understand this?",
    riskColor: "#25D366",
    riskLabel: "Low Risk",
    detail:
      "This is a strong privacy protection. Only you and your recipient can access personal messages.",
  },
];

function NewConsentDemo({
  onComplete,
}: {
  onComplete: (result: "informed") => void;
}) {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const handleAnswer = (understood: boolean) => {
    const q = questions[currentQ];
    setAnswers((prev) => ({ ...prev, [q.id]: understood }));

    setTimeout(() => {
      if (currentQ < questions.length - 1) {
        setCurrentQ((prev) => prev + 1);
      } else {
        setFinished(true);
        setTimeout(() => onComplete("informed"), 1000);
      }
    }, 400);
  };

  const progress =
    ((currentQ + (answers[questions[currentQ]?.id] !== undefined ? 1 : 0)) /
      questions.length) *
    100;

  if (finished) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 border border-wa-green/30 text-center"
      >
        <CheckCircle className="w-12 h-12 text-wa-green mx-auto mb-4" />
        <h3 className="text-white font-bold text-xl mb-2">
          Genuinely Informed
        </h3>
        <p className="text-white/60 text-sm">
          You've acknowledged all key policy points. This is real consent.
        </p>
      </motion.div>
    );
  }

  const q = questions[currentQ];

  return (
    <div className="flex flex-col gap-4">
      <div className="glass rounded-2xl p-6 border border-wa-green/20">
        <div className="text-xs text-white/40 uppercase tracking-wider mb-4 font-medium">
          New Approach — Acknowledgment
        </div>

        {/* Progress */}
        <div className="flex items-center justify-between text-xs text-white/40 mb-2">
          <span>
            Question {currentQ + 1} of {questions.length}
          </span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden mb-6">
          <motion.div
            className="h-full rounded-full bg-wa-green"
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>

        {/* Risk badge */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.25 }}
          >
            <div
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{
                background: `${q.riskColor}18`,
                color: q.riskColor,
                border: `1px solid ${q.riskColor}40`,
              }}
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: q.riskColor }}
              />
              {q.riskLabel}
            </div>

            {/* Question */}
            <p className="text-white font-medium text-base leading-relaxed mb-3">
              {q.question}
            </p>

            {/* Detail */}
            <p className="text-white/50 text-xs leading-relaxed mb-6 p-3 rounded-xl bg-white/5">
              {q.detail}
            </p>

            {/* Answer buttons */}
            <div className="flex gap-3">
              <button
                onClick={() => handleAnswer(false)}
                className="flex-1 py-3 rounded-xl border border-risk-high/30 text-risk-high text-sm font-medium hover:bg-risk-high/10 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <XCircle className="w-4 h-4" />I don't understand
              </button>
              <button
                onClick={() => handleAnswer(true)}
                className="flex-1 py-3 rounded-xl border border-wa-green/30 text-wa-green text-sm font-medium hover:bg-wa-green/10 transition-all duration-200 flex items-center justify-center gap-2"
              >
                <CheckCircle className="w-4 h-4" />I understand
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ── Comparison Section ─────────────────────────────────────────
function ComparisonSection() {
  const [oldDone, setOldDone] = useState(false);
  const [newDone, setNewDone] = useState(false);
  const [reset, setReset] = useState(0);

  return (
    <div className="flex flex-col gap-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Old */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <XCircle className="w-5 h-5 text-risk-high" />
            <span className="text-white font-bold">Before</span>
            <span className="text-white/40 text-sm">— Blind checkbox</span>
          </div>
          {!oldDone ? (
            <OldConsentDemo
              key={`old-${reset}`}
              onComplete={() => setOldDone(true)}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-2xl p-6 border border-risk-high/20 text-center"
            >
              <XCircle className="w-10 h-10 text-risk-high mx-auto mb-3" />
              <p className="text-white font-bold mb-1">Zero comprehension</p>
              <p className="text-white/50 text-sm">
                Legally agreed. Actually informed? No.
              </p>
            </motion.div>
          )}
        </div>

        {/* New */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <CheckCircle className="w-5 h-5 text-wa-green" />
            <span className="text-white font-bold">After</span>
            <span className="text-white/40 text-sm">
              — Active acknowledgment
            </span>
          </div>
          {!newDone ? (
            <NewConsentDemo
              key={`new-${reset}`}
              onComplete={() => setNewDone(true)}
            />
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass rounded-2xl p-6 border border-wa-green/20 text-center"
            >
              <CheckCircle className="w-10 h-10 text-wa-green mx-auto mb-3" />
              <p className="text-white font-bold mb-1">Fully informed</p>
              <p className="text-white/50 text-sm">
                Legally agreed. Actually informed? Yes.
              </p>
            </motion.div>
          )}
        </div>
      </div>

      {(oldDone || newDone) && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <button
            onClick={() => {
              setOldDone(false);
              setNewDone(false);
              setReset((r) => r + 1);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl glass border border-white/10 text-white/50 text-sm hover:text-white hover:border-white/30 transition-all duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            Reset Demo
          </button>
        </motion.div>
      )}
    </div>
  );
}

// ── Why It Works ───────────────────────────────────────────────
const benefits = [
  {
    icon: Brain,
    title: "Forces Active Processing",
    color: "#25D366",
    description:
      "Reading a question and selecting an answer activates comprehension. Clicking a checkbox activates only muscle memory.",
  },
  {
    icon: ShieldCheck,
    title: "Risk-Aware Acknowledgment",
    color: "#FFD700",
    description:
      "Each question is tagged with a risk level so users immediately understand which policy points matter most.",
  },
  {
    icon: CheckSquare,
    title: "Still Legally Compliant",
    color: "#128C7E",
    description:
      "The acknowledgment flow still captures user consent — it just replaces blind agreement with genuine understanding.",
  },
];

// ── Page ───────────────────────────────────────────────────────
export default function ConsentPage() {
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
            <Brain className="w-4 h-4" />
            Consent Redesigned
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Not a checkbox.
            <br />
            <span className="text-gradient">An acknowledgment.</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            The problem with "I Agree" is that it requires zero comprehension.
            The fix is simple — replace blind agreement with{" "}
            <span className="text-white font-medium">
              active acknowledgment
            </span>{" "}
            that confirms the user actually understands what they're agreeing
            to.
          </p>
        </motion.div>

        {/* Comparison Demo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <ComparisonSection />
        </motion.div>

        {/* Why It Works */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-black text-white text-center mb-8">
            Why this works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {benefits.map((b, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="glass corner-glow glass-hover rounded-2xl p-6"
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${b.color}18` }}
                >
                  <b.icon className="w-5 h-5" style={{ color: b.color }} />
                </div>
                <h3 className="text-white font-bold mb-2">{b.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">
                  {b.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Key Insight */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-wa-green/20 mb-16"
        >
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-wa-green/10 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-wa-green" />
            </div>
            <div>
              <h3 className="text-white font-bold text-xl mb-3">
                The Core Insight
              </h3>
              <p className="text-white/60 leading-relaxed">
                Companies need legal consent. Users need genuine understanding.
                These two goals{" "}
                <span className="text-white font-medium">
                  don't have to conflict.
                </span>{" "}
                Active acknowledgment satisfies both — it's legally valid AND it
                ensures the user has actually processed what they're agreeing
                to. The checkbox solved a legal problem. Acknowledgment solves a
                human one.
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
            Next — make the policy feel personal to each user
          </p>
          <a
            href="/fingerprint"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
          >
            See Personal Risk Profile →
          </a>
        </motion.div>
      </div>
    </div>
  );
}
