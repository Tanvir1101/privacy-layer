"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import {
  Brain,
  Clock,
  FileText,
  MousePointerClick,
  Scale,
  Frown,
} from "lucide-react";
import HeroBackground from "@/components/HeroBackground";

const reasons = [
  {
    icon: FileText,
    title: "Walls of Legal Text",
    color: "#FF4C4C",
    stat: "2,500+",
    statLabel: "average words",
    description:
      "Privacy policies are written by lawyers for lawyers. The average policy is longer than the average short story — packed with dense legal language that requires a law degree to understand.",
    example:
      '"We may process your personal data on the basis of our legitimate interests, except where such interests are overridden by your interests or fundamental rights and freedoms..."',
  },
  {
    icon: Clock,
    title: "Impossible Time Cost",
    color: "#FFD700",
    stat: "72 hrs",
    statLabel: "per year",
    description:
      "Carnegie Mellon researchers calculated that if Americans actually read every privacy policy they encountered, it would take 76 work days per year. Nobody has that time.",
    example:
      "WhatsApp's privacy policy alone takes approximately 18 minutes to read at average reading speed.",
  },
  {
    icon: Brain,
    title: "Cognitive Overload",
    color: "#25D366",
    stat: "8 sec",
    statLabel: "attention span",
    description:
      "By the time a privacy policy appears, users are already mid-task — signing up, making a purchase, downloading an app. Their cognitive load is maxed out and the policy feels like an obstacle.",
    example:
      "Users in studies describe policies as 'background noise' — present but completely ignored.",
  },
  {
    icon: MousePointerClick,
    title: "Consent Fatigue",
    color: "#128C7E",
    stat: "100+",
    statLabel: "policies yearly",
    description:
      "The average person encounters dozens of consent requests every week. After the hundredth 'I Agree' checkbox, clicking through becomes pure muscle memory — no reading required.",
    example:
      '"I just click accept on everything. I have no idea what I\'m agreeing to." — Common user response in UX research',
  },
  {
    icon: Scale,
    title: "Powerlessness by Design",
    color: "#9B59B6",
    stat: "Take it",
    statLabel: "or leave it",
    description:
      "Most privacy policies are non-negotiable. Users know they can't change the terms — so reading feels pointless. It's a 'take it or leave it' situation, and most people take it.",
    example:
      "WhatsApp's 2021 policy update gave users the choice to accept or lose access to the app entirely.",
  },
  {
    icon: Frown,
    title: "No Visual Hierarchy",
    color: "#E67E22",
    stat: "0",
    statLabel: "visual guidance",
    description:
      "Current policies are a sea of uniform text — no color, no icons, no hierarchy. Nothing signals what's important versus what's boilerplate. Every sentence looks equally important.",
    example:
      "A critical clause about sharing your data with Meta appears in the same visual style as a routine disclaimer about account creation.",
  },
];

function ReasonCard({
  reason,
  index,
}: {
  reason: (typeof reasons)[0];
  index: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="glass corner-glow glass-hover rounded-2xl p-6 flex flex-col gap-4"
    >
      {/* Header */}
      <div className="flex items-start justify-between">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: `${reason.color}18` }}
        >
          <reason.icon className="w-5 h-5" style={{ color: reason.color }} />
        </div>
        <div className="text-right">
          <div className="text-2xl font-black" style={{ color: reason.color }}>
            {reason.stat}
          </div>
          <div className="text-white/40 text-xs">{reason.statLabel}</div>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-white font-bold text-lg">{reason.title}</h3>

      {/* Description */}
      <p className="text-white/60 text-sm leading-relaxed">
        {reason.description}
      </p>

      {/* Example quote */}
      <div
        className="rounded-xl p-3 border-l-2 text-xs text-white/40 italic leading-relaxed"
        style={{
          background: `${reason.color}08`,
          borderColor: `${reason.color}40`,
        }}
      >
        {reason.example}
      </div>
    </motion.div>
  );
}

// Attention bar component
function AttentionBar() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const bars = [
    { label: "Food Label", value: 82, color: "#25D366" },
    { label: "Movie Rating", value: 74, color: "#25D366" },
    { label: "News Article", value: 51, color: "#FFD700" },
    { label: "Terms of Service", value: 9, color: "#FF4C4C" },
    { label: "Privacy Policy", value: 6, color: "#FF4C4C" },
  ];

  return (
    <div ref={ref} className="flex flex-col gap-3 w-full">
      {bars.map((bar, i) => (
        <div key={i} className="flex items-center gap-4">
          <div className="w-32 text-right text-sm text-white/50 shrink-0">
            {bar.label}
          </div>
          <div className="flex-1 h-8 rounded-lg bg-white/5 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={isInView ? { width: `${bar.value}%` } : {}}
              transition={{ duration: 1, delay: i * 0.15, ease: "easeOut" }}
              className="h-full rounded-lg flex items-center px-3"
              style={{
                background: `${bar.color}30`,
                borderRight: `2px solid ${bar.color}`,
              }}
            >
              <span className="text-xs font-bold" style={{ color: bar.color }}>
                {bar.value}%
              </span>
            </motion.div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ProblemPage() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="relative min-h-screen overflow-hidden pt-24 pb-20">
      <HeroBackground />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-risk-high/30 text-risk-high text-sm font-medium mb-6">
            <Frown className="w-4 h-4" />
            The Problem
          </div>
          <h1 className="text-4xl md:text-6xl font-black mb-6">
            Why user attention
            <br />
            <span className="text-gradient">is critically low</span>
          </h1>
          <p className="text-white/60 text-lg max-w-2xl mx-auto leading-relaxed">
            It's not that users don't care about their privacy. It's that the
            current design of privacy policies makes it{" "}
            <span className="text-white font-medium">
              practically impossible
            </span>{" "}
            to engage with them meaningfully.
          </p>
        </motion.div>

        {/* Attention Comparison Chart */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 mb-16"
        >
          <h2 className="text-xl font-bold text-white mb-2">
            User Attention Rate by Content Type
          </h2>
          <p className="text-white/40 text-sm mb-8">
            Percentage of users who actually read before interacting
          </p>
          <AttentionBar />
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {reasons.map((reason, i) => (
            <ReasonCard key={i} reason={reason} index={i} />
          ))}
        </div>

        {/* WhatsApp Specific Callout */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 border border-wa-green/20"
        >
          <div className="flex flex-col md:flex-row gap-8 items-center">
            <div className="flex-1">
              <div className="text-wa-green text-sm font-medium mb-2">
                Case Study — WhatsApp
              </div>
              <h3 className="text-2xl font-black text-white mb-4">
                The 2021 Policy Crisis
              </h3>
              <p className="text-white/60 leading-relaxed text-sm">
                In January 2021, WhatsApp updated its privacy policy requiring
                users to accept data sharing with Meta or lose access to the
                app. Millions of users panicked and switched to Signal — not
                because the policy was new, but because for the first time they
                were{" "}
                <span className="text-white font-medium">
                  forced to confront what they had already agreed to years ago.
                </span>
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4 shrink-0">
              {[
                { value: "2B+", label: "Users affected", color: "#FF4C4C" },
                {
                  value: "500%",
                  label: "Signal downloads spike",
                  color: "#FFD700",
                },
                {
                  value: "0%",
                  label: "Users who read original policy",
                  color: "#FF4C4C",
                },
                {
                  value: "2018",
                  label: "When data sharing started",
                  color: "#128C7E",
                },
              ].map((item, i) => (
                <div key={i} className="glass rounded-xl p-4 text-center">
                  <div
                    className="text-xl font-black mb-1"
                    style={{ color: item.color }}
                  >
                    {item.value}
                  </div>
                  <div className="text-white/40 text-xs">{item.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Next page CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-16"
        >
          <p className="text-white/40 text-sm mb-4">
            Now let's look at how policies are currently presented
          </p>
          <a
            href="/current"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-wa-green text-black font-bold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green"
          >
            See Current State →
          </a>
        </motion.div>
      </div>
    </div>
  );
}
