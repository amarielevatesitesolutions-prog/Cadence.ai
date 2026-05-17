import React from "react";
import Marquee from "react-fast-marquee";
import { Apple, MessageSquare, Smartphone, Watch, Activity, Dumbbell, Calendar, CreditCard } from "lucide-react";

const items = [
  { label: "Apple Health", icon: Apple },
  { label: "Oura Ring", icon: Watch },
  { label: "WhatsApp", icon: MessageSquare },
  { label: "SMS / iMessage", icon: Smartphone },
  { label: "Whoop", icon: Activity },
  { label: "Mindbody", icon: Calendar },
  { label: "TrueCoach", icon: Dumbbell },
  { label: "Stripe", icon: CreditCard },
];

export default function IntegrationsMarquee() {
  return (
    <section className="border-b border-[#E5E7EB] bg-[#F5F5F7]" data-testid="integrations-strip">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 lg:py-14">
        <div className="flex items-center gap-4 mb-6">
          <span className="h-px flex-1 bg-[#E5E7EB]" />
          <span className="overline text-[#0A0A0A]">Works with your ecosystem</span>
          <span className="h-px flex-1 bg-[#E5E7EB]" />
        </div>

        <div className="marquee-fade">
          <Marquee speed={36} gradient={false} pauseOnHover>
            {items.concat(items).map((it, i) => {
              const Icon = it.icon;
              return (
                <div
                  key={i}
                  className="mx-6 flex items-center gap-3 text-[#0A0A0A]"
                  data-testid={`integration-${it.label.toLowerCase().replace(/[^a-z]/g, "-")}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                  <span className="font-display text-xl lg:text-2xl font-semibold tracking-tight">
                    {it.label}
                  </span>
                </div>
              );
            })}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
