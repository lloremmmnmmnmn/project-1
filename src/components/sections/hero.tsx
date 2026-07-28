"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, ChevronDown, ShieldCheck, Users, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/content/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-950 via-primary-900 to-primary-800 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.07]" />
      <div className="pointer-events-none absolute inset-0 bg-noise opacity-[0.05]" />

      <motion.div
        className="pointer-events-none absolute -left-24 top-16 h-72 w-72 rounded-full bg-primary-500/30 blur-3xl animate-float-slow"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute right-0 top-40 h-96 w-96 rounded-full bg-accent-500/20 blur-3xl animate-float"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-primary-400/20 blur-3xl animate-float-slow"
        aria-hidden="true"
      />

      <div className="container-page relative flex flex-col items-center gap-10 py-24 text-center sm:py-28 lg:gap-14 lg:py-36">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5 text-accent-300" />
          2025 Annual Report now available
          <Link href="/about/reports" className="ml-1 inline-flex items-center gap-0.5 font-semibold text-accent-300 hover:text-accent-200">
            Read it <ArrowRight className="h-3 w-3" />
          </Link>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08 }}
          className="text-balance max-w-4xl text-4xl font-bold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl"
        >
          Public services, <span className="text-gradient bg-gradient-to-r from-accent-300 via-accent-200 to-white bg-clip-text text-transparent">reimagined</span> for every citizen
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16 }}
          className="max-w-2xl text-balance text-lg text-white/75 sm:text-xl"
        >
          {siteConfig.description}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24 }}
          className="flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button asChild size="lg" variant="accent">
            <Link href="/services">
              Explore services <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-white/25 text-white hover:bg-white/10">
            <Link href="/about">
              <PlayCircle className="h-4 w-4" />
              Learn about us
            </Link>
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="grid w-full max-w-3xl grid-cols-3 gap-4 border-t border-white/10 pt-8 sm:gap-8"
        >
          {[
            { icon: Users, label: "Citizens served online", value: "2.4M+" },
            { icon: ShieldCheck, label: "Digital services live", value: "47" },
            { icon: Sparkles, label: "Satisfaction score", value: "96%" },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1.5">
              <item.icon className="h-5 w-5 text-accent-300" />
              <span className="text-2xl font-bold sm:text-3xl">{item.value}</span>
              <span className="text-center text-xs text-white/60 sm:text-sm">{item.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-white/50 sm:flex"
      >
        <span className="text-[11px] uppercase tracking-widest">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
          <ChevronDown className="h-4 w-4" />
        </motion.div>
      </motion.div>

      <svg
        className="absolute -bottom-1 left-0 w-full text-background"
        viewBox="0 0 1440 60"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 60H1440V0C1200 40 240 40 0 0V60Z" fill="currentColor" />
      </svg>
    </section>
  );
}
