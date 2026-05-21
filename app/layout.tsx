import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import NavBar from "@/components/NavBar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Privacy Layers — Redesigning How Users Read Privacy Policies",
  description:
    "A UX/UI case study on why users don't read privacy policies and how moment-based visual design can fix it. Using WhatsApp as a case study.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-wa-black text-white">
        {/* Noise texture overlay */}
        <div className="noise-overlay" />
        <TooltipProvider>
          {/* Navigation */}
          <NavBar />
          {/* Page content */}
          <main className="relative z-10 flex-1">{children}</main>
        </TooltipProvider>
      </body>
    </html>
  );
}
