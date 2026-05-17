import React from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const items = [
  {
    q: "Which wearables and apps do you integrate with today?",
    a: "Apple Health, Oura Ring and Whoop for recovery; WhatsApp, SMS (Twilio) and Instagram DMs for the Speed-to-Lead agent; Mindbody, Google Calendar and Stripe for ops. We add new sources every two weeks based on operator votes.",
  },
  {
    q: "Does the AI ever message my clients without me seeing?",
    a: "No. Every message and program change is logged in a coach inbox. You can require approval before sending, pause the agent per client, or take over a conversation instantly.",
  },
  {
    q: "How does PulseFlow learn my voice?",
    a: "During onboarding we ingest your past lead conversations, brand voice guide, and FAQ. The agent's responses are tuned per studio — and you can edit any reply template in plain English.",
  },
  {
    q: "What happens to clients on a low-recovery day?",
    a: "The Recovery Adjuster reduces intensity and volume, swaps in tempo or mobility work, and writes the client a short note explaining the change. Coaches review the day's auto-adjustments in one screen and approve in a tap.",
  },
  {
    q: "Is my client data secure?",
    a: "Yes. Health data stays encrypted at rest and in transit, with strict per-tenant isolation. We're SOC 2 Type I and HIPAA-aligned, with full data export on request.",
  },
  {
    q: "When do founding members get access?",
    a: "We're onboarding the first 100 studios and trainers in cohorts of 10 starting January. Waitlist members get an invite + their founding price locked for life.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="overline mb-4">FAQ</div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
              Questions, answered<br />in plain English.
            </h2>
            <p className="mt-6 text-[#4B4B4B] leading-relaxed max-w-md">
              Still curious? Drop us a note in the waitlist form and we'll reply
              personally before your spot opens up.
            </p>
          </div>

          <div className="lg:col-span-7">
            <Accordion type="single" collapsible className="w-full" data-testid="faq-accordion">
              {items.map((item, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="border-b border-[#E5E7EB]"
                  data-testid={`faq-item-${i}`}
                >
                  <AccordionTrigger className="text-left font-display font-semibold text-lg lg:text-xl tracking-tight text-[#0A0A0A] hover:no-underline py-6">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-[#4B4B4B] leading-relaxed pb-6 text-base">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}
