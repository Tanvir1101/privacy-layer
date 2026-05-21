"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  MessageCircle,
  Building2,
  CreditCard,
  Radio,
  User,
  ShieldAlert,
  ArrowRight,
  RotateCcw,
  AlertTriangle,
  Info,
  Shield,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import {
  byTrigger,
  riskConfig,
  type PolicyPoint,
} from "@/lib/whatsapp-policy-data";

// ── Usage Options ──────────────────────────────────────────────
const usageOptions = [
  {
    id: "messaging",
    icon: MessageCircle,
    label: "Personal Messaging",
    description: "Chats, calls, photos with friends & family",
    color: "#25D366",
  },
  {
    id: "payments",
    icon: CreditCard,
    label: "WhatsApp Pay",
    description: "Sending & receiving money",
    color: "#FF4C4C",
  },
  {
    id: "messaging-business",
    icon: Building2,
    label: "Business Chats",
    description: "Messaging brands, shops, services",
    color: "#FFD700",
  },
  {
    id: "channels",
    icon: Radio,
    label: "Channels & Status",
    description: "Following channels, posting status",
    color: "#128C7E",
  },
  {
    id: "support",
    icon: User,
    label: "Customer Support",
    description: "Contacting WhatsApp for help",
    color: "#9B59B6",
  },
];

// ── Risk Meter ─────────────────────────────────────────────────
function RiskMeter({ score }: { score: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  const color = score >= 70 ? "#FF4C4C" : score >= 40 ? "#FFD700" : "#25D366";
  const label =
    score >= 70
      ? "High Risk Profile"
      : score >= 40
        ? "Medium Risk Profile"
        : "Low Risk Profile";

  return (
    <div ref={ref} className="flex flex-col items-center gap-4">
      {/* Circle meter */}
      <div className="relative w-40 h-40">
        <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
          {/* Track */}
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="10"
          />
          {/* Progress */}
          <motion.circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke={color}
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 50}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 50 }}
            animate={
              inView
                ? {
                    strokeDashoffset: 2 * Math.PI * 50 * (1 - score / 100),
                  }
                : {}
            }
            transition={{ duration: 1.2, ease: "easeOut" }}
            style={{ filter: `drop-shadow(0 0 8px ${color})` }}
          />
        </svg>
        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="text-3xl font-black"
            style={{ color }}
          >
            {score}
          </motion.div>
          <div className="text-white/40 text-xs">/ 100</div>
        </div>
      </div>
      <div className="text-center">
        <div className="font-bold text-lg" style={{ color }}>
          {label}
        </div>
        <div className="text-white/40 text-sm mt-1">
          Based on your WhatsApp usage
        </div>
      </div>
    </div>
  );
}

// ── Result Card ────────────────────────────────────────────────
function ResultCard({ point, index }: { point: PolicyPoint; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const config = riskConfig[point.riskLevel];

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className={`glass rounded-xl overflow-hidden transition-all duration-300 ${config.className}`}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 flex-1">
            <span className="text-xl mt-0.5">{point.emoji}</span>
            <div className="flex-1">
              <div
                className="text-xs font-bold uppercase tracking-wider mb-1"
                style={{ color: config.color }}
              >
                {config.label}
              </div>
              <p className="text-white/80 text-sm font-medium leading-snug">
                {point.summary}
              </p>
            </div>
          </div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="shrink-0 w-6 h-6 rounded-lg flex items-center justify-center transition-colors"
            style={{ background: `${config.color}18` }}
          >
            <motion.div
              animate={{ rotate: expanded ? 45 : 0 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowRight
                className="w-3.5 h-3.5"
                style={{ color: config.color }}
              />
            </motion.div>
          </button>
        </div>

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

// ── Risk Profile Result ────────────────────────────────────────
function RiskProfile({
  selected,
  onReset,
}: {
  selected: string[];
  onReset: () => void;
}) {
  // Map selected usage IDs to policy trigger keys
  const triggerMap: Record<string, PolicyPoint["trigger"][]> = {
    messaging: ["messaging"],
    payments: ["payments"],
    "messaging-business": ["messaging"],
    channels: ["channels"],
    support: ["support"],
  };

  // Always include signup points
  const relevantTriggers = new Set<PolicyPoint["trigger"]>(["signup"]);
  selected.forEach((id) => {
    triggerMap[id]?.forEach((t) => relevantTriggers.add(t));
  });

  // Collect unique policy points
  const seen = new Set<string>();
  const relevantPoints: PolicyPoint[] = [];
  relevantTriggers.forEach((trigger) => {
    byTrigger(trigger).forEach((point) => {
      if (!seen.has(point.id)) {
        seen.add(point.id);
        relevantPoints.push(point);
      }
    });
  });

  const highCount = relevantPoints.filter((p) => p.riskLevel === "high").length;
  const medCount = relevantPoints.filter(
    (p) => p.riskLevel === "medium",
  ).length;
  const lowCount = relevantPoints.filter((p) => p.riskLevel === "low").length;

  // Score: high=25pts, medium=10pts, low=0pts (capped at 100)
  const score = Math.min(100, highCount * 22 + medCount * 10);

  const sorted = [
    ...relevantPoints.filter((p) => p.riskLevel === "high"),
    ...relevantPoints.filter((p) => p.riskLevel === "medium"),
    ...relevantPoints.filter((p) => p.riskLevel === "low"),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-8"
    >
      {/* Risk Meter */}
      <div className="glass rounded-2xl p-8 text-center border border-white/10">
        <div className="text-xs text-white/40 uppercase tracking-wider mb-6 font-medium">
          Your Personal Risk Profile
        </div>
        <RiskMeter score={score} />

        {/* Risk breakdown */}
        <div className="grid grid-cols-3 gap-4 mt-8">
          {[
            {
              label: "High Risk",
              count: highCount,
              color: "#FF4C4C",
              icon: AlertTriangle,
            },
            {
              label: "Medium Risk",
              count: medCount,
              color: "#FFD700",
              icon: Info,
            },
            {
              label: "Low Risk",
              count: lowCount,
              color: "#25D366",
              icon: Shield,
            },
          ].map((item, i) => (
            <div
              key={i}
              className="rounded-xl p-3 text-center"
              style={{ background: `${item.color}10` }}
            >
              <item.icon
                className="w-4 h-4 mx-auto mb-1"
                style={{ color: item.color }}
              />
              <div
                className="text-2xl font-black"
                style={{ color: item.color }}
              >
                {item.count}
              </div>
              <div className="text-white/40 text-xs">{item.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Relevant Policy Points */}
      <div>
        <h3 className="text-white font-bold text-lg mb-4">
          Policy points that apply to{" "}
          <span className="text-gradient">your usage</span>
        </h3>
        <div className="flex flex-col gap-3">
          {sorted.map((point, i) => (
            <ResultCard key={point.id} point={point} index={i} />
          ))}
        </div>
      </div>

      {/* Reset */}
      <div className="text-center">
        <button
          onClick={onReset}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl glass border border-white/10 text-white/50 text-sm hover:text-white hover:border-white/30 transition-all duration-200"
        >
          <RotateCcw className="w-4 h-4" />
          Start Over
        </button>
      </div>
    </motion.div>
  );
}

// ── Usage Selector ─────────────────────────────────────────────
function UsageSelector({
  onGenerate,
}: {
  onGenerate: (selected: string[]) => void;
}) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col gap-6"
    >
      <div className="glass rounded-2xl p-8 border border-white/10">
        <div className="text-center mb-8">
          <ShieldAlert className="w-10 h-10 text-wa-green mx-auto mb-3" />
          <h2 className="text-white font-bold text-2xl mb-2">
            How do you use WhatsApp?
          </h2>
          <p className="text-white/50 text-sm">
            Select all that apply — we'll show only the policy points relevant
            to you
          </p>
        </div>

        <div className="flex flex-col gap-3 mb-8">
          {usageOptions.map((option) => {
            const isSelected = selected.includes(option.id);
            return (
              <motion.button
                key={option.id}
                onClick={() => toggle(option.id)}
                whileTap={{ scale: 0.98 }}
                className="flex items-center gap-4 p-4 rounded-xl border transition-all duration-200 text-left"
                style={
                  isSelected
                    ? {
                        background: `${option.color}12`,
                        borderColor: `${option.color}50`,
                      }
                    : {
                        background: "rgba(255,255,255,0.03)",
                        borderColor: "rgba(255,255,255,0.08)",
                      }
                }
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all duration-200"
                  style={{
                    background: isSelected
                      ? `${option.color}25`
                      : "rgba(255,255,255,0.05)",
                  }}
                >
                  <option.icon
                    className="w-5 h-5 transition-all duration-200"
                    style={{
                      color: isSelected
                        ? option.color
                        : "rgba(255,255,255,0.3)",
                    }}
                  />
                </div>
                <div className="flex-1">
                  <div
                    className="font-medium text-sm transition-colors duration-200"
                    style={{
                      color: isSelected ? "white" : "rgba(255,255,255,0.6)",
                    }}
                  >
                    {option.label}
                  </div>
                  <div className="text-white/30 text-xs mt-0.5">
                    {option.description}
                  </div>
                </div>
                <div
                  className="w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all duration-200"
                  style={
                    isSelected
                      ? { background: option.color, borderColor: option.color }
                      : { borderColor: "rgba(255,255,255,0.2)" }
                  }
                >
                  {isSelected && (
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
              </motion.button>
            );
          })}
        </div>

        <button
          disabled={selected.length === 0}
          onClick={() => onGenerate(selected)}
          className={`w-full py-4 rounded-xl font-bold text-base transition-all duration-300 ${
            selected.length > 0
              ? "bg-wa-green text-black shadow-glow-green hover:bg-wa-dark hover:text-white"
              : "bg-white/5 text-white/20 cursor-not-allowed"
          }`}
        >
          {selected.length === 0
            ? "Select at least one option"
            : `Generate My Risk Profile →`}
        </button>
      </div>
    </motion.div>
  );
}

// ── Page ───────────────────────────────────────────────────────
export default function FingerprintPage() {
  const [generated, setGenerated] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  const handleGenerate = (s: string[]) => {
    setSelected(s);
    setGenerated(true);
  };

  return (
    <div className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <HeroBackground />

      <div className="relative z-10 max-w-2xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-green/30 text-wa-green text-sm font-medium mb-6">
            <ShieldAlert className="w-4 h-4" />
            Personal Risk Profile
          </div>
          <h1 className="text-4xl md:text-5xl font-black mb-6">
            Your privacy risk,
            <br />
            <span className="text-gradient">personalised.</span>
          </h1>
          <p className="text-white/60 text-lg leading-relaxed">
            Abstract policies feel irrelevant. But when you see only the points
            that apply to{" "}
            <span className="text-white font-medium">how you actually use</span>{" "}
            WhatsApp — they become impossible to ignore.
          </p>
        </motion.div>

        {/* Selector or Result */}
        <AnimatePresence mode="wait">
          {!generated ? (
            <motion.div
              key="selector"
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <UsageSelector onGenerate={handleGenerate} />
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <RiskProfile
                selected={selected}
                onReset={() => setGenerated(false)}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next CTA */}
        {generated && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-12"
          >
            <p className="text-white/40 text-sm mb-4">
              Next — experience the policy as a scroll-driven story
            </p>
            <a
              href="/storytelling"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
            >
              See Scroll Storytelling →
              <ArrowRight className="w-4 h-4" />
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
}
