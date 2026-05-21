"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Shield, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Problem", href: "/problem" },
  { label: "Current State", href: "/current" },
  { label: "Risk Breakdown", href: "/breakdown" },
  { label: "Consent", href: "/consent" },
  { label: "Risk Profile", href: "/fingerprint" },
  { label: "Storytelling", href: "/storytelling" },
  { label: "Solution", href: "/solution" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "glass border-b border-white/10 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-wa-green flex items-center justify-center group-hover:shadow-glow-green transition-all duration-300">
                <Shield className="w-4 h-4 text-black" />
              </div>
              <div className="absolute inset-0 rounded-full bg-wa-green opacity-0 group-hover:opacity-30 blur-md transition-all duration-300" />
            </div>
            <span className="font-bold text-lg text-white">
              Privacy<span className="text-gradient">Layers</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative px-3 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  pathname === link.href
                    ? "text-wa-green"
                    : "text-white/60 hover:text-white"
                }`}
              >
                {pathname === link.href && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 bg-wa-green/10 border border-wa-green/30 rounded-lg"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.4 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <Link
              href="/solution"
              className="px-4 py-2 rounded-lg bg-wa-green text-black text-sm font-semibold hover:bg-wa-dark hover:text-white transition-all duration-200 shadow-glow-green hover:shadow-glow-teal"
            >
              View Solution →
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden text-white/70 hover:text-white transition-colors"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 left-4 right-4 z-40 glass border border-white/10 rounded-2xl p-4 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    pathname === link.href
                      ? "bg-wa-green/10 text-wa-green border border-wa-green/30"
                      : "text-white/60 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/solution"
                onClick={() => setMenuOpen(false)}
                className="mt-2 px-4 py-3 rounded-xl bg-wa-green text-black text-sm font-semibold text-center hover:bg-wa-dark hover:text-white transition-all duration-200"
              >
                View Solution →
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}