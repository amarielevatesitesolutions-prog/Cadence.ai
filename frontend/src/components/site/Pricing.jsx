import React from "react";
import { motion } from "framer-motion";
import { Check, ArrowRight, Star } from "lucide-react";

const plans = [
  {
    name: "Solo",
    blurb: "For independent trainers running their book.",
    monthly: "$79",
    early: "$39",
    features: [
      "Speed-to-Lead agent (SMS only)",
      "Up to 50 active clients",
      "Apple Health + Oura sync",
      "Weekly operations digest",
    ],
    cta: "Join waitlist",
    highlight: false,
  },
  {
    name: "Studio",
    blurb: "For boutique gyms with a coaching team.",
    monthly: "$249",
    early: "$124",
    features: [
      "Speed-to-Lead on SMS + WhatsApp + IG DMs",
      "Up to 250 active members",
      "Recovery Adjuster on all clients",
      "Mindbody, Stripe, GCal integrations",
      "Multi-coach inbox + handoff",
    ],
    cta: "Get founding pricing",
    highlight: true,
  },
  {
    name: "Network",
    blurb: "For multi-location operators & franchises.",
    monthly: "Custom",
    early: "−40%",
    features: [
      "Everything in Studio",
      "Unlimited locations & coaches",
      "Custom data sources & SLAs",
      "Dedicated onboarding lead",
    ],
    cta: "Talk to us",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="border-b border-[#E5E7EB] bg-[#F5F5F7]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end mb-14">
          <div className="lg:col-span-8">
            <div className="overline mb-4 flex items-center gap-2"><Star className="h-3.5 w-3.5 fill-[#0055FF] text-[#0055FF]" /> Founding member offer</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
              Lock in <span className="text-[#0055FF]">50% off</span> for life.
            </h2>
            <p className="mt-5 text-[#4B4B4B] lg:text-lg max-w-2xl leading-relaxed">
              The first 100 operators on the waitlist get founding pricing forever, white-glove onboarding,
              and direct access to the team building PulseFlow.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border border-[#E5E7EB] bg-white">
          {plans.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`p-8 lg:p-10 ${
                i < plans.length - 1 ? "md:border-r border-[#E5E7EB]" : ""
              } ${p.highlight ? "bg-[#0A0A0A] text-white" : ""}`}
              data-testid={`pricing-plan-${p.name.toLowerCase()}`}
            >
              <div className="flex items-center justify-between">
                <h3 className={`font-display text-2xl font-semibold tracking-tight ${p.highlight ? "text-white" : "text-[#0A0A0A]"}`}>
                  {p.name}
                </h3>
                {p.highlight && (
                  <span className="text-[10px] uppercase tracking-widest font-bold bg-[#0055FF] text-white px-2 py-1">
                    Most popular
                  </span>
                )}
              </div>
              <p className={`mt-2 text-sm ${p.highlight ? "text-white/70" : "text-[#4B4B4B]"}`}>
                {p.blurb}
              </p>

              <div className="mt-8">
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-5xl font-bold tracking-tighter">
                    {p.early}
                  </span>
                  {p.monthly !== "Custom" && (
                    <span className={`text-sm line-through ${p.highlight ? "text-white/50" : "text-[#4B4B4B]"}`}>
                      {p.monthly}/mo
                    </span>
                  )}
                </div>
                <div className={`text-xs mt-2 uppercase tracking-widest font-semibold ${p.highlight ? "text-[#0055FF]" : "text-[#0055FF]"}`}>
                  Founding price · forever
                </div>
              </div>

              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm">
                    <Check className={`h-4 w-4 mt-0.5 flex-shrink-0 ${p.highlight ? "text-[#0055FF]" : "text-[#0055FF]"}`} />
                    <span className={p.highlight ? "text-white/90" : "text-[#0A0A0A]"}>{f}</span>
                  </li>
                ))}
              </ul>

              <a
                href="#waitlist"
                data-testid={`pricing-cta-${p.name.toLowerCase()}`}
                className={`mt-10 inline-flex items-center gap-2 px-6 py-3.5 font-semibold w-full justify-center transition-all ${
                  p.highlight
                    ? "bg-[#0055FF] text-white hover:bg-[#0044CC]"
                    : "border border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-white"
                }`}
              >
                {p.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
