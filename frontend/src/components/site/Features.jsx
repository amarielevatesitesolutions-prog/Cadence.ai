import React from "react";
import { motion } from "framer-motion";
import { Bot, Activity, Calendar, BarChart3, Zap, ShieldCheck } from "lucide-react";

const WEARABLE_IMG =
  "https://images.unsplash.com/photo-1690016424217-03f4d9427a6a?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA2MDV8MHwxfHNlYXJjaHwyfHxmaXRuZXNzJTIwc21hcnR3YXRjaCUyMHdvcmtvdXR8ZW58MHx8fHwxNzc5MDI0NjUwfDA&ixlib=rb-4.1.0&q=85";

export default function Features() {
  return (
    <section id="features" className="border-b border-[#E5E7EB] bg-[#F5F5F7]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-7">
            <div className="overline mb-4">Feature highlights</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
              Built for boutique gyms,<br />trained on operator obsession.
            </h2>
          </div>
          <p className="lg:col-span-5 text-[#4B4B4B] lg:text-lg leading-relaxed">
            Every feature ships with a default opinion: do the work for the operator,
            keep the human in the loop, never spam a member.
          </p>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          <BentoLarge
            className="md:col-span-4"
            icon={Bot}
            title="AI Speed-to-Lead Agent"
            body="Conversational SMS & WhatsApp agent that qualifies, objection-handles and books trials 24/7 — trained on your voice."
            tag="Core"
          />
          <BentoImage
            className="md:col-span-2"
            src={WEARABLE_IMG}
            title="Wearable-aware sessions"
            body="Real-time Oura, Apple Health & Whoop signals reshape every session."
          />

          <Bento className="md:col-span-2" icon={Activity} title="Recovery Adjuster">
            HRV, sleep and readiness automatically tune intensity, volume and tempo.
          </Bento>
          <Bento className="md:col-span-2" icon={Calendar} title="Booking on autopilot">
            Trials drop into Mindbody, Google Calendar or your CRM the moment a lead says yes.
          </Bento>
          <Bento className="md:col-span-2" icon={BarChart3} title="Operator dashboard">
            One screen. Lead pipeline, session adherence, retention risk — without spreadsheets.
          </Bento>

          <Bento className="md:col-span-3" icon={Zap} title="Re-engagement engine">
            Spots ghosting members and sends warm, human-feeling check-ins before they cancel.
          </Bento>
          <Bento className="md:col-span-3" icon={ShieldCheck} title="Human-in-the-loop guardrails">
            Every message and program change is reviewable. Pause the agent any time, per client.
          </Bento>
        </div>
      </div>
    </section>
  );
}

function Bento({ icon: Icon, title, children, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`bento ${className}`}
      data-testid={`feature-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
    >
      <div className="flex items-center justify-between mb-6">
        <span className="flex h-9 w-9 items-center justify-center bg-[#0A0A0A] text-white">
          <Icon className="h-4 w-4" strokeWidth={2} />
        </span>
        <span className="kbd">FEATURE</span>
      </div>
      <h3 className="font-display text-xl font-semibold tracking-tight text-[#0A0A0A]">{title}</h3>
      <p className="mt-2 text-sm text-[#4B4B4B] leading-relaxed">{children}</p>
    </motion.div>
  );
}

function BentoLarge({ icon: Icon, title, body, tag, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`bento relative overflow-hidden ${className}`}
      data-testid={`feature-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
    >
      <div className="flex items-center justify-between mb-8">
        <span className="flex h-10 w-10 items-center justify-center bg-[#0055FF] text-white">
          <Icon className="h-5 w-5" strokeWidth={2} />
        </span>
        <span className="kbd">{tag}</span>
      </div>
      <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0A0A0A] max-w-md leading-tight">
        {title}
      </h3>
      <p className="mt-4 text-[#4B4B4B] leading-relaxed max-w-xl">{body}</p>

      {/* Decorative grid */}
      <div className="mt-10 grid grid-cols-4 gap-0 border border-[#E5E7EB]">
        {["RESPONSE", "QUALIFIED", "BOOKED", "WIN-RATE"].map((l, i) => (
          <div key={l} className="p-4 border-r last:border-r-0 border-[#E5E7EB]">
            <div className="text-[10px] uppercase tracking-widest text-[#4B4B4B] font-bold">{l}</div>
            <div className="font-display text-xl font-bold mt-1 text-[#0A0A0A]">
              {["48s", "82%", "3.4×", "47%"][i]}
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

function BentoImage({ src, title, body, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5 }}
      className={`relative overflow-hidden border border-[#E5E7EB] ${className}`}
      data-testid={`feature-${title.toLowerCase().replace(/[^a-z]+/g, "-")}`}
    >
      <img src={src} alt={title} className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent" />
      <div className="relative h-full min-h-[260px] flex flex-col justify-end p-6 text-white">
        <h3 className="font-display text-2xl font-semibold tracking-tight">{title}</h3>
        <p className="mt-2 text-sm text-white/85 leading-relaxed">{body}</p>
      </div>
    </motion.div>
  );
}
