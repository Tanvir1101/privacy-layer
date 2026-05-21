"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, AlertTriangle, Clock, Users } from "lucide-react";
import HeroBackground from "@/components/HeroBackground";

const stats = [
  {
    icon: Clock,
    value: "72 hrs",
    label: "To read all policies you encounter yearly",
    color: "#FF4C4C",
  },
  {
    icon: Users,
    value: "91%",
    label: "Of users never read privacy policies",
    color: "#FFD700",
  },
  {
    icon: AlertTriangle,
    value: "6 sec",
    label: "Average time spent on a privacy policy",
    color: "#25D366",
  },
  {
    icon: Shield,
    value: "2,500+",
    label: "Average words in a privacy policy",
    color: "#128C7E",
  },
];

// Simulated wall of text from WhatsApp's policy
const policyWallText = `We are one of the Meta Companies. You can learn more further below in this Privacy Policy about the ways in which we share information across this family of companies. This Privacy Policy applies to all of our Services unless specified otherwise. Please also read WhatsApp's Terms of Service ("Terms"), which describe the terms under which you use and we provide our Services. We require certain information to provide our Services. For example, you must have a phone number to create an account. We collect information you provide when you register, use, or purchase our Services, or when you contact us for support. Information we collect includes your Account Information such as your phone number, profile name and photo. Your account information is used to create your WhatsApp account and to communicate the account to you and others. We process this information as it is necessary to fulfill our contract with you. Location information received from you in messages. We use your location information, such as your current location shared in a message, to provide, improve, and support our Services. Usage and log information with respect to your use of our services such as service-related, diagnostic, and performance information. Transaction and payment data including information needed to complete the transaction, information about your payment method. Customer support and other communications you send us including information related to your use of our Services. Businesses you interact with using our Services may provide us with information about their interactions with you. We require each of these businesses to act in accordance with applicable law when providing any information to us. When you message with a business on WhatsApp, keep in mind that the content you share may be visible to several people in that business. In addition, some businesses might be working with third-party service providers which may include Meta to help manage their communications with their customers. For example a business may give such third-party service provider access to its communications to send, store, read, manage, or otherwise process them for the business. To understand how a business processes your information including how it might share your information with third parties or Meta you should review that business privacy policy or contact the business directly. We work with third-party service providers and other Meta Companies to help us operate, provide, improve, understand, customize, support, and market our Services.`;

export default function HeroPage() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      <HeroBackground />

      {/* Policy wall of text — blurred in background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <p
          className="text-white/5 text-xs leading-5 max-w-4xl px-8 text-justify select-none"
          style={{ filter: "blur(1px)" }}
        >
          {policyWallText}
        </p>
      </div>

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-wa-green/30 text-wa-green text-sm font-medium mb-8"
        >
          <Shield className="w-4 h-4" />
          UX/UI Case Study — WhatsApp Privacy Policy
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-black leading-tight mb-6"
        >
          You&apos;ve agreed to things
          <br />
          <span className="text-gradient">you&apos;ve never read.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Privacy policies are broken — too long, too legal, too invisible.
          This is a case study on how{" "}
          <span className="text-wa-green font-medium">moment-based visual design</span>{" "}
          can finally make users care, using WhatsApp as our subject.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-20"
        >
          <Link
            href="/problem"
            className="px-8 py-4 rounded-xl bg-wa-green text-black font-bold text-base hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green hover:shadow-glow-teal"
          >
            Explore the Problem →
          </Link>
          <Link
            href="/solution"
            className="px-8 py-4 rounded-xl glass border border-white/10 text-white font-medium text-base hover:border-wa-green/40 hover:text-wa-green transition-all duration-200"
          >
            Jump to Solution
          </Link>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
              className="glass corner-glow glass-hover rounded-2xl p-5 text-left"
            >
              <stat.icon
                className="w-5 h-5 mb-3"
                style={{ color: stat.color }}
              />
              <div
                className="text-2xl font-black mb-1"
                style={{ color: stat.color }}
              >
                {stat.value}
              </div>
              <div className="text-white/50 text-xs leading-snug">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex flex-col items-center gap-2 text-white/30 text-sm"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-white/20 flex items-start justify-center pt-1"
          >
            <div className="w-1 h-2 rounded-full bg-wa-green" />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}