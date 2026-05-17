import React from "react";
import { Activity, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] text-white" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-20 lg:pt-28 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-7">
            <div className="overline text-[#0055FF]">PulseFlow AI</div>
            <h3 className="mt-5 font-display text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tighter leading-[0.95]">
              The operations<br />layer for boutique<br />fitness.
            </h3>
            <a
              href="#waitlist"
              data-testid="footer-cta"
              className="mt-10 inline-flex items-center gap-3 bg-white text-[#0A0A0A] px-7 py-4 font-semibold hover:bg-[#0055FF] hover:text-white transition-colors"
            >
              Join the waitlist <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-8">
            <FooterCol title="Product" links={["How it works", "Features", "Pricing", "FAQ"]} />
            <FooterCol title="Company" links={["About", "Careers", "Contact", "Press"]} />
          </div>
        </div>

        <div className="mt-20 pt-8 border-t border-white/15 flex flex-wrap items-center justify-between gap-4 text-sm text-white/60">
          <div className="flex items-center gap-2.5">
            <span className="flex h-6 w-6 items-center justify-center bg-white text-[#0A0A0A]">
              <Activity className="h-3.5 w-3.5" strokeWidth={2.5} />
            </span>
            <span className="font-display font-bold tracking-tight text-white">
              PULSEFLOW<span className="text-[#0055FF]">.</span>AI
            </span>
          </div>
          <div>© {new Date().getFullYear()} PulseFlow Systems Inc. Built for operators.</div>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-white">Privacy</a>
            <a href="#" className="hover:text-white">Terms</a>
            <a href="#" className="hover:text-white">Security</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <div className="text-xs font-bold uppercase tracking-widest text-white/50 mb-4">{title}</div>
      <ul className="space-y-3">
        {links.map((l) => (
          <li key={l}>
            <a href="#" className="text-white/85 hover:text-[#0055FF] transition-colors">
              {l}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
