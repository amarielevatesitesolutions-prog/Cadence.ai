import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Watch, Check, ArrowRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <section id="how" className="border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="max-w-3xl">
          <div className="overline mb-4">How it works</div>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
            Two AI agents.<br />One unfair advantage.
          </h2>
          <p className="mt-6 text-base lg:text-lg text-[#4B4B4B] max-w-2xl leading-relaxed">
            PulseFlow plugs into the tools you already use and runs two purpose-built agents
            in the background — so leads don't go cold and workouts always match how your clients feel today.
          </p>
        </div>

        {/* Step 1 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          data-testid="how-step-1"
        >
          <div className="lg:col-span-5">
            <div className="step-num">01</div>
            <div className="overline mt-4">Speed-to-Lead Agent</div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-3 text-[#0A0A0A]">
              Reply to every lead in under 60 seconds — in your voice.
            </h3>
            <p className="mt-5 text-[#4B4B4B] leading-relaxed">
              Connect your lead forms, Instagram DMs and missed calls. PulseFlow texts back instantly
              over SMS or WhatsApp, qualifies fit, handles objections, and books a trial straight into
              your calendar.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Qualifies goals, schedule and budget",
                "Books trials into Mindbody / Google Calendar",
                "Hands off cleanly to a human at any moment",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-[#0A0A0A]">
                  <Check className="h-4 w-4 mt-0.5 text-[#0055FF] flex-shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <ChatMock />
          </div>
        </motion.div>

        {/* Step 2 */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mt-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
          data-testid="how-step-2"
        >
          <div className="lg:col-span-7 order-2 lg:order-1">
            <RecoveryMock />
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="step-num">02</div>
            <div className="overline mt-4">Recovery Adjuster</div>
            <h3 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-3 text-[#0A0A0A]">
              Workouts that match how your clients <em className="not-italic text-[#0055FF]">actually</em> feel.
            </h3>
            <p className="mt-5 text-[#4B4B4B] leading-relaxed">
              PulseFlow reads HRV, sleep, and readiness from Oura, Apple Health and Whoop each morning
              — then adjusts intensity, volume and recovery work automatically. Coaches review &amp;
              ship in one tap.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Auto-deload on low HRV or poor sleep",
                "Push intensity on green days, never miss a PR window",
                "Sends explanation notes to clients so they trust the change",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-[#0A0A0A]">
                  <Check className="h-4 w-4 mt-0.5 text-[#0055FF] flex-shrink-0" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        <div className="mt-20 flex flex-wrap items-center gap-4">
          <a href="#waitlist" className="btn-primary" data-testid="how-cta">
            Get early access <ArrowRight className="h-4 w-4" />
          </a>
          <span className="text-sm text-[#4B4B4B]">No card required. 50% off forever for founding members.</span>
        </div>
      </div>
    </section>
  );
}

function ChatMock() {
  return (
    <div className="border border-[#E5E7EB] bg-white">
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E7EB] bg-[#F5F5F7]">
        <div className="flex items-center gap-2">
          <MessageSquare className="h-4 w-4 text-[#0055FF]" />
          <span className="text-xs font-bold uppercase tracking-widest">WhatsApp · Sarah K.</span>
        </div>
        <span className="kbd">LIVE</span>
      </div>
      <div className="p-5 space-y-3">
        <Bubble side="left" time="9:14am">
          Hey! I saw your ad — do you do 6am classes?
        </Bubble>
        <Bubble side="right" time="9:14am" agent>
          Hi Sarah! Yes — 6am Strength runs Mon/Wed/Fri. Quick question:
          are you training mostly for strength, body comp, or both?
        </Bubble>
        <Bubble side="left" time="9:15am">
          Both. Mostly strength though, I've been lifting ~2 years.
        </Bubble>
        <Bubble side="right" time="9:15am" agent>
          Perfect fit. I've held Tuesday 6am for a free trial — want me to lock it in? 🔒
        </Bubble>
        <div className="pt-2 flex items-center gap-2">
          <span className="kbd">trial booked</span>
          <span className="kbd">added to mindbody</span>
          <span className="kbd">coach notified</span>
        </div>
      </div>
    </div>
  );
}

function Bubble({ children, side, time, agent }) {
  const right = side === "right";
  return (
    <div className={`flex ${right ? "justify-end" : "justify-start"}`}>
      <div className={`max-w-[80%] ${right ? "text-right" : ""}`}>
        <div
          className={`inline-block px-4 py-2.5 text-sm leading-relaxed ${
            right
              ? "bg-[#0055FF] text-white"
              : "bg-[#F5F5F7] text-[#0A0A0A] border border-[#E5E7EB]"
          }`}
        >
          {children}
        </div>
        <div className="text-[10px] text-[#4B4B4B] mt-1">
          {agent && <span className="font-semibold text-[#0055FF] mr-1">PulseFlow</span>}
          {time}
        </div>
      </div>
    </div>
  );
}

function RecoveryMock() {
  return (
    <div className="border border-[#E5E7EB] bg-white">
      <div className="flex items-center justify-between px-5 py-3 border-b border-[#E5E7EB] bg-[#F5F5F7]">
        <div className="flex items-center gap-2">
          <Watch className="h-4 w-4 text-[#0055FF]" />
          <span className="text-xs font-bold uppercase tracking-widest">Today · Marco D.</span>
        </div>
        <span className="kbd">AUTO-ADJUSTED</span>
      </div>
      <div className="grid grid-cols-3 gap-0 border-b border-[#E5E7EB]">
        <Metric label="HRV" value="38" delta="-22%" warn />
        <Metric label="Sleep" value="5h 42m" delta="-1h 18m" warn />
        <Metric label="Readiness" value="58" delta="−14" warn />
      </div>
      <div className="p-5">
        <div className="text-xs font-bold uppercase tracking-widest text-[#0A0A0A] mb-3">Today's session</div>
        <div className="space-y-2 text-sm">
          <Row name="Back Squat 5×5" original="@ 85% 1RM" adjusted="→ 5×3 @ 72%" />
          <Row name="RDL 4×8" original="@ 70%" adjusted="→ 3×8 @ 60%" />
          <Row name="Accessory volume" original="6 sets" adjusted="→ 3 sets + mobility" />
        </div>
        <div className="mt-5 text-xs text-[#4B4B4B] leading-relaxed border-t border-[#E5E7EB] pt-3">
          <span className="font-semibold text-[#0A0A0A]">Note to client:</span> "Sleep + HRV dropped last night — pulled volume back so you stay healthy for Thursday's PR test."
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value, delta, warn }) {
  return (
    <div className="p-5 border-r last:border-r-0 border-[#E5E7EB]">
      <div className="text-[10px] uppercase tracking-widest text-[#4B4B4B] font-semibold">{label}</div>
      <div className="font-display text-3xl font-bold tracking-tight mt-1 text-[#0A0A0A]">{value}</div>
      <div className={`text-xs mt-1 font-semibold ${warn ? "text-[#0055FF]" : "text-[#10B981]"}`}>{delta}</div>
    </div>
  );
}

function Row({ name, original, adjusted }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] pb-2 last:border-b-0">
      <span className="text-[#0A0A0A] font-medium">{name}</span>
      <span className="text-[#4B4B4B] text-xs">
        <span className="line-through mr-2">{original}</span>
        <span className="text-[#0055FF] font-semibold">{adjusted}</span>
      </span>
    </div>
  );
}
