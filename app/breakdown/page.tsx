"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Shield,
  AlertTriangle,
  Info,
  ChevronDown,
  Filter,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";
import {
  policyData,
  highRisk,
  mediumRisk,
  lowRisk,
  riskConfig,
  type PolicyPoint,
  type RiskLevel,
} from "@/lib/whatsapp-policy-data";

// ── Risk Card ──────────────────────────────────────────────────
function RiskCard({
  point,
  index,
}: {
  point: PolicyPoint;
  index: number;
}) {
  const [level, setLevel] = useState<1 | 2 | 3>(1);
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const config = riskConfig[point.riskLevel];

  const levelContent = {
    1: { label: "Summary", content: point.summary },
    2: { label: "What This Means", content: point.meaning },
    3: { label: "Legal Text", content: point.legal },
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className={`glass corner-glow rounded-2xl overflow-hidden transition-all duration-300 ${config.className}`}
    >
      {/* Top color bar */}
      <div
        className="h-1 w-full"
        style={{ background: config.color }}
      />

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
              style={{ background: config.bg }}
            >
              {point.emoji}
            </div>
            <div>
              <div
                className="text-xs font-bold uppercase tracking-wider mb-1"
                style={{ color: config.color }}
              >
                {config.label}
              </div>
              <h3 className="text-white font-bold text-base leading-tight">
                {point.title}
              </h3>
            </div>
          </div>
        </div>

        {/* 3-Level Toggle */}
        <div className="flex gap-1 mb-4 p-1 rounded-xl bg-white/5">
          {([1, 2, 3] as const).map((l) => (
            <button
              key={l}
              onClick={() => setLevel(l)}
              className="flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-200"
              style={
                level === l
                  ? {
                      background: config.bg,
                      color: config.color,
                      border: `1px solid ${config.border}`,
                    }
                  : { color: "rgba(255,255,255,0.3)" }
              }
            >
              {l === 1 ? "Summary" : l === 2 ? "Meaning" : "Legal"}
            </button>
          ))}
        </div>

        {/* Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={level}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="rounded-xl p-4 min-h-[80px]"
            style={{ background: config.bg }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: config.color }}
            >
              {levelContent[level].label}
            </div>
            <p
              className={`text-sm leading-relaxed ${
                level === 3
                  ? "text-white/40 italic"
                  : level === 2
                  ? "text-white/70"
                  : "text-white/90 font-medium"
              }`}
            >
              {levelContent[level].content}
            </p>
          </motion.div>
        </AnimatePresence>

        {/* Trigger badge */}
        <div className="mt-4 flex items-center justify-between">
          <span
            className="px-3 py-1 rounded-full text-xs font-medium capitalize"
            style={{
              background: `${config.color}12`,
              color: `${config.color}90`,
            }}
          >
            Triggered at: {point.trigger}
          </span>
          <div className="flex gap-1">
            {[1, 2, 3].map((dot) => (
              <div
                key={dot}
                className="w-1.5 h-1.5 rounded-full transition-all duration-200"
                style={{
                  background: dot <= level ? config.color : "rgba(255,255,255,0.1)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Risk Section ───────────────────────────────────────────────
function RiskSection({
  title,
  points,
  riskLevel,
  index,
}: {
  title: string;
  points: PolicyPoint[];
  riskLevel: RiskLevel;
  index: number;
}) {
  const [collapsed, setCollapsed] = useState(false);
  const config = riskConfig[riskLevel];
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-12"
    >
      {/* Section Header */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="flex items-center gap-4 mb-6 w-full text-left group"
      >
        <div
          className="w-12 h-12 rounded-2xl flex items-center justify-center"
          style={{ background: config.bg, border: `1px solid ${config.border}` }}
        >
          {riskLevel === "high" ? (
            <AlertTriangle className="w-6 h-6" style={{ color: config.color }} />
          ) : riskLevel === "medium" ? (
            <Info className="w-6 h-6" style={{ color: config.color }} />
          ) : (
            <Shield className="w-6 h-6" style={{ color: config.color }} />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black" style={{ color: config.color }}>
              {title}
            </h2>
            <span
              className="px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: config.bg, color: config.color }}
            >
              {points.length} points
            </span>
          </div>
          <p className="text-white/40 text-sm mt-0.5">
            {riskLevel === "high"
              ? "Critical information you must know before using WhatsApp"
              : riskLevel === "medium"
              ? "Important points worth understanding about your data"
              : "Positive features and user controls WhatsApp provides"}
          </p>
        </div>
        <motion.div
          animate={{ rotate: collapsed ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown className="w-5 h-5 text-white/30" />
        </motion.div>
      </button>

      {/* Divider */}
      <div
        className="h-px w-full mb-6 opacity-30"
        style={{ background: `linear-gradient(90deg, ${config.color}, transparent)` }}
      />

      {/* Cards */}
      <AnimatePresence>
        {!collapsed && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, height: 0 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {points.map((point, i) => (
              <RiskCard key={point.id} point={point} index={i} />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ── Filter Bar ─────────────────────────────────────────────────
function FilterBar({
  active,
  onChange,
}: {
  active: string;
  onChange: (f: string) => void;
}) {
  const filters = [
    { key: "all", label: "All", count: policyData.length, color: "#ffffff" },
    { key: "high", label: "High Risk", count: highRisk.length, color: "#FF4C4C" },
    { key: "medium", label: "Medium Risk", count: mediumRisk.length, color: "#FFD700" },
    { key: "low", label: "Low Risk", count: lowRisk.length, color: "#25D366" },
  ];

  return (
    <div className="flex flex-wrap gap-2 justify-center mb-12">
      {filters.map((f) => (
        <button
          key={f.key}
          onClick={() => onChange(f.key)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200"
          style={
            active === f.key
              ? {
                  background: `${f.color}18`,
                  border: `1px solid ${f.color}50`,
                  color: f.color,
                }
              : {
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(255,255,255,0.4)",
                }
          }
        >
          <span>{f.label}</span>
          <span
            className="px-1.5 py-0.5 rounded-md text-xs font-bold"
            style={
              active === f.key
                ? { background: `${f.color}30`, color: f.color }
                : { background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.3)" }
            }
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}

// ── Page ───────────────────────────────────────────────────────
export default function BreakdownPage() {
  const [filter, setFilter] = useState("all");

  return (
    <div className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <HeroBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-green/30 text-wa-green text-sm font-medium mb-6">
            <Filter className="w-4 h-4" />
            Risk Breakdown
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            WhatsApp's policy
            <br />
            <span className="text-gradient">decoded by risk level</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            Every point in WhatsApp's privacy policy categorized from{" "}
            <span className="text-risk-high font-medium">high risk</span> to{" "}
            <span className="text-risk-low font-medium">low risk</span> — with
            3 levels of detail so you can read as deep as you want.
          </p>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-3 gap-4 mb-12"
        >
          {[
            { label: "High Risk", count: highRisk.length, color: "#FF4C4C" },
            { label: "Medium Risk", count: mediumRisk.length, color: "#FFD700" },
            { label: "Low Risk", count: lowRisk.length, color: "#25D366" },
          ].map((item, i) => (
            <div key={i} className="glass rounded-2xl p-5 text-center">
              <div
                className="text-4xl font-black mb-1"
                style={{ color: item.color }}
              >
                {item.count}
              </div>
              <div className="text-white/40 text-sm">{item.label}</div>
            </div>
          ))}
        </motion.div>

        {/* Filter Bar */}
        <FilterBar active={filter} onChange={setFilter} />

        {/* Sections */}
        {(filter === "all" || filter === "high") && (
          <RiskSection
            title="High Risk"
            points={highRisk}
            riskLevel="high"
            index={0}
          />
        )}
        {(filter === "all" || filter === "medium") && (
          <RiskSection
            title="Medium Risk"
            points={mediumRisk}
            riskLevel="medium"
            index={1}
          />
        )}
        {(filter === "all" || filter === "low") && (
          <RiskSection
            title="Low Risk"
            points={lowRisk}
            riskLevel="low"
            index={2}
          />
        )}

        {/* Next CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <p className="text-white/40 text-sm mb-4">
            Now let's redesign how consent actually works
          </p>
          <a
            href="/consent"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
          >
            See Consent Redesign →
          </a>
        </motion.div>
      </div>
    </div>
  );
}