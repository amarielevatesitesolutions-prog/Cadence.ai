import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, MessageSquare, Watch, Sparkles } from "lucide-react";

const HERO_IMG =
  "https://images.unsplash.com/photo-1745872708309-98f3f13bb842?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MjJ8MHwxfHNlYXJjaHwyfHxib3V0aXF1ZSUyMGd5bSUyMHRyYWluZXIlMjB0YWJsZXR8ZW58MHx8fHwxNzc5MDI0NjUwfDA&ixlib=rb-4.1.0&q=85";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden border-b border-[#E5E7EB]">
      <div className="absolute inset-0 bg-grid opacity-50 pointer-events-none" aria-hidden />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 pt-16 lg:pt-24 pb-16 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="overline mb-6 flex items-center gap-3"
            >
              <span className="h-px w-10 bg-[#0055FF]" />
              The AI Operations Layer
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.05 }}
              className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]"
              data-testid="hero-headline"
            >
              Run a boutique gym<br />
              like a <span className="text-[#0055FF]">pro team</span>.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.12 }}
              className="mt-7 max-w-xl text-base lg:text-lg leading-relaxed text-[#4B4B4B]"
            >
              PulseFlow AI qualifies every lead in 60 seconds over SMS &amp; WhatsApp, and
              automatically adjusts client workouts using Oura and Apple Health recovery
              data. Less admin. More members. Better results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.18 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a href="#waitlist" className="btn-primary" data-testid="hero-cta-primary">
                Join the waitlist <ArrowUpRight className="h-4 w-4" />
              </a>
              <a href="#how" className="btn-ghost text-sm" data-testid="hero-cta-secondary">
                See how it works →
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-12 grid grid-cols-3 gap-0 border border-[#E5E7EB]"
            >
              <Stat k="60s" v="Avg. lead reply" />
              <Stat k="3.4×" v="Trial conversions" />
              <Stat k="11 hrs" v="Saved / week" border />
            </motion.div>
          </div>

          {/* Visual */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5E7EB] bg-[#F5F5F7]"
            >
              <img
                src={HERO_IMG}
                alt="Trainer using PulseFlow AI on a tablet inside a boutique gym"
                className="w-full h-full object-cover"
                data-testid="hero-image"
                loading="eager"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent h-1/3" />

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="absolute left-4 top-4 bg-white/95 backdrop-blur border border-[#E5E7EB] p-3 max-w-[220px]"
              >
                <div className="flex items-center gap-2 mb-1">
                  <MessageSquare className="h-3.5 w-3.5 text-[#0055FF]" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#0A0A0A]">Speed-to-Lead</span>
                </div>
                <p className="text-xs text-[#4B4B4B] leading-snug">
                  "Hey Sarah — looks like you'd be a great fit for our 6am Strength. Want to lock in a trial Tuesday?"
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.75 }}
                className="absolute right-4 bottom-4 bg-white/95 backdrop-blur border border-[#E5E7EB] p-3 max-w-[230px]"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Watch className="h-3.5 w-3.5 text-[#0055FF]" />
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#0A0A0A]">Recovery</span>
                </div>
                <div className="flex items-end justify-between">
                  <div>
                    <div className="font-display text-2xl font-bold leading-none">62<span className="text-sm text-[#4B4B4B]">/100</span></div>
                    <div className="text-[10px] text-[#4B4B4B] mt-1">Oura readiness</div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-[#0055FF]">
                      <Sparkles className="h-3 w-3" /> Auto-adjusted
                    </div>
                    <div className="text-[10px] text-[#4B4B4B]">−15% volume today</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ k, v, border }) {
  return (
    <div className={`px-5 py-5 ${border ? "" : "border-r border-[#E5E7EB]"}`}>
      <div className="font-display text-3xl font-bold leading-none tracking-tight text-[#0A0A0A]">{k}</div>
      <div className="text-xs text-[#4B4B4B] mt-1.5 uppercase tracking-wider">{v}</div>
    </div>
  );
}
