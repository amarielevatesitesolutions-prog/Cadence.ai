import React from "react";
import Navbar from "../components/site/Navbar";
import Hero from "../components/site/Hero";
import IntegrationsMarquee from "../components/site/IntegrationsMarquee";
import HowItWorks from "../components/site/HowItWorks";
import Features from "../components/site/Features";
import Testimonials from "../components/site/Testimonials";
import Pricing from "../components/site/Pricing";
import FAQ from "../components/site/FAQ";
import Waitlist from "../components/site/Waitlist";
import Footer from "../components/site/Footer";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white text-[#0A0A0A] font-body">
      <Navbar />
      <main>
        <Hero />
        <IntegrationsMarquee />
        <HowItWorks />
        <Features />
        <Testimonials />
        <Pricing />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
