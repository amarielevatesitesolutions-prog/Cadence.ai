import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { toast } from "sonner";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Loader2,
  CheckCircle2,
  Copy,
  Check,
  Share2,
  Users,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const businessOptions = [
  "Boutique gym / studio",
  "Independent personal trainer",
  "Strength & conditioning facility",
  "Online coaching business",
  "Multi-location operator",
  "Other",
];

const leadOptions = [
  "0–25 leads / month",
  "26–75 leads / month",
  "76–200 leads / month",
  "200+ leads / month",
];

function readRefFromUrl() {
  if (typeof window === "undefined") return "";
  const params = new URLSearchParams(window.location.search);
  return (params.get("ref") || "").trim().toUpperCase();
}

export default function Waitlist() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    business_type: "",
    monthly_leads: "",
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [entry, setEntry] = useState(null); // server response (with referral_code, position)
  const [status, setStatus] = useState(null); // live status (referrals + effective position)
  const [copied, setCopied] = useState(false);
  const incomingRef = useMemo(() => readRefFromUrl(), []);

  const set = (k) => (v) => setForm((f) => ({ ...f, [k]: v }));

  // Poll status every 15s while success view is shown (so referrals update live)
  useEffect(() => {
    if (!entry?.referral_code) return;
    let cancelled = false;
    const fetchStatus = async () => {
      try {
        const res = await axios.get(`${API}/waitlist/status/${entry.referral_code}`);
        if (!cancelled) setStatus(res.data);
      } catch {
        /* ignore */
      }
    };
    fetchStatus();
    const id = setInterval(fetchStatus, 15000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [entry?.referral_code]);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.business_type || !form.monthly_leads) {
      toast.error("Please fill in all required fields.");
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post(`${API}/waitlist`, {
        ...form,
        ref: incomingRef || undefined,
      });
      setEntry(res.data);
      toast.success("You're on the list. We'll be in touch soon.");
      setForm({ name: "", email: "", business_type: "", monthly_leads: "", notes: "" });
    } catch (err) {
      const msg =
        err?.response?.data?.detail ||
        "Something went wrong. Please try again in a moment.";
      toast.error(typeof msg === "string" ? msg : "Submission failed.");
    } finally {
      setLoading(false);
    }
  };

  const referralUrl = entry?.referral_code
    ? `${window.location.origin}/?ref=${entry.referral_code}`
    : "";

  const copyLink = async () => {
    if (!referralUrl) return;
    try {
      await navigator.clipboard.writeText(referralUrl);
      setCopied(true);
      toast.success("Referral link copied.");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy. Try selecting the link manually.");
    }
  };

  const shareNative = async () => {
    if (!referralUrl) return;
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Cadence AI — early access",
          text: "I'm getting early access to Cadence AI for boutique gyms. Skip the line with my link:",
          url: referralUrl,
        });
      } catch {
        /* user cancelled */
      }
    } else {
      copyLink();
    }
  };

  const reset = () => {
    setEntry(null);
    setStatus(null);
  };

  const referrals = status?.referrals ?? 0;
  const boost = status?.boost_per_referral ?? 5;
  const effective = status?.effective_position ?? entry?.position;

  return (
    <section id="waitlist" className="border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 section-pad">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <div className="overline mb-4">Join the waitlist</div>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[0.95] text-[#0A0A0A]">
              Be one of the first<br />100 operators.
            </h2>
            <p className="mt-6 text-[#4B4B4B] lg:text-lg max-w-md leading-relaxed">
              Founding members get 50% off forever, white-glove onboarding,
              and a direct line to the team. Spots are limited and reviewed weekly.
            </p>

            {incomingRef && !entry && (
              <div className="mt-8 border border-[#0055FF] bg-[#0055FF]/5 p-4" data-testid="referral-banner">
                <div className="overline text-[#0055FF] mb-1">Invited by a friend</div>
                <div className="text-sm text-[#0A0A0A]">
                  You're applying with referral code{" "}
                  <span className="font-mono-pf font-bold">{incomingRef}</span>. They'll
                  skip <strong>{5} spots</strong> when you join.
                </div>
              </div>
            )}

            <div className="mt-10 border-t border-[#E5E7EB] pt-6 space-y-4 text-sm text-[#4B4B4B]">
              <Bullet>No credit card. No contract.</Bullet>
              <Bullet>We reply to every submission personally.</Bullet>
              <Bullet>Your data stays yours — exportable any time.</Bullet>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-white border border-[#E5E7EB] p-8 lg:p-10"
            data-testid="waitlist-form"
          >
            {entry ? (
              <SuccessView
                entry={entry}
                referralUrl={referralUrl}
                referrals={referrals}
                boost={boost}
                effective={effective}
                copied={copied}
                onCopy={copyLink}
                onShare={shareNative}
                onReset={reset}
              />
            ) : (
              <form onSubmit={submit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field id="name" label="Your name *">
                    <Input
                      id="name"
                      data-testid="waitlist-input-name"
                      value={form.name}
                      onChange={(e) => set("name")(e.target.value)}
                      placeholder="Alex Morgan"
                      className="rounded-none border-black/20 focus:border-[#0055FF] focus:ring-1 focus:ring-[#0055FF] h-12"
                      required
                    />
                  </Field>

                  <Field id="email" label="Work email *">
                    <Input
                      id="email"
                      type="email"
                      data-testid="waitlist-input-email"
                      value={form.email}
                      onChange={(e) => set("email")(e.target.value)}
                      placeholder="alex@yourgym.com"
                      className="rounded-none border-black/20 focus:border-[#0055FF] focus:ring-1 focus:ring-[#0055FF] h-12"
                      required
                    />
                  </Field>

                  <Field id="business" label="Business type *">
                    <Select value={form.business_type} onValueChange={set("business_type")}>
                      <SelectTrigger
                        id="business"
                        data-testid="waitlist-select-business"
                        className="rounded-none border-black/20 focus:ring-1 focus:ring-[#0055FF] h-12"
                      >
                        <SelectValue placeholder="Select one" />
                      </SelectTrigger>
                      <SelectContent>
                        {businessOptions.map((o) => (
                          <SelectItem key={o} value={o}>{o}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>

                  <Field id="leads" label="Monthly leads *">
                    <Select value={form.monthly_leads} onValueChange={set("monthly_leads")}>
                      <SelectTrigger
                        id="leads"
                        data-testid="waitlist-select-leads"
                        className="rounded-none border-black/20 focus:ring-1 focus:ring-[#0055FF] h-12"
                      >
                        <SelectValue placeholder="Select range" />
                      </SelectTrigger>
                      <SelectContent>
                        {leadOptions.map((o) => (
                          <SelectItem key={o} value={o}>{o}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </Field>
                </div>

                <Field id="notes" label="What problem are you most hoping we solve?" className="mt-5">
                  <Textarea
                    id="notes"
                    data-testid="waitlist-input-notes"
                    value={form.notes}
                    onChange={(e) => set("notes")(e.target.value)}
                    placeholder="Optional — gives us context for onboarding."
                    className="rounded-none border-black/20 focus:border-[#0055FF] focus:ring-1 focus:ring-[#0055FF] min-h-[110px]"
                  />
                </Field>

                <div className="mt-8 flex flex-wrap items-center gap-4 pt-6 border-t border-[#E5E7EB]">
                  <button
                    type="submit"
                    className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
                    disabled={loading}
                    data-testid="waitlist-submit"
                  >
                    {loading ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> Submitting…</>
                    ) : (
                      <>Join the waitlist <ArrowRight className="h-4 w-4" /></>
                    )}
                  </button>
                  <span className="text-xs text-[#4B4B4B]">
                    By joining you agree to our friendly{" "}
                    <a href="#" className="underline">Terms</a> and{" "}
                    <a href="#" className="underline">Privacy</a>.
                  </span>
                </div>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SuccessView({
  entry,
  referralUrl,
  referrals,
  boost,
  effective,
  copied,
  onCopy,
  onShare,
  onReset,
}) {
  return (
    <div className="py-2" data-testid="waitlist-success">
      <div className="flex items-center gap-3">
        <CheckCircle2 className="h-7 w-7 text-[#0055FF]" />
        <h3 className="font-display text-3xl font-bold tracking-tight text-[#0A0A0A]">
          You're in, {entry.name.split(" ")[0]}.
        </h3>
      </div>
      <p className="mt-3 text-[#4B4B4B] leading-relaxed">
        We just emailed your founding-member kit and we'll be in touch within 48 hours
        with onboarding details.
      </p>

      {/* Position card */}
      <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 gap-0 border border-[#E5E7EB]">
        <Stat label="Your position" value={`#${effective ?? entry.position}`} />
        <Stat label="Original spot" value={`#${entry.position}`} sub={effective !== entry.position ? "moved up" : null} />
        <Stat label="Referrals" value={String(referrals)} icon={Users} />
      </div>

      {/* Referral */}
      <div className="mt-8 border border-[#E5E7EB] p-6 bg-[#F5F5F7]">
        <div className="overline text-[#0055FF] mb-3">Skip the line</div>
        <h4 className="font-display text-xl font-semibold tracking-tight text-[#0A0A0A]">
          Skip <span className="text-[#0055FF]">{boost} spots</span> for every operator you refer.
        </h4>
        <p className="mt-2 text-sm text-[#4B4B4B] leading-relaxed">
          Share your link with gym owners or trainers — the moment they join, you move up automatically.
        </p>

        <div className="mt-5 flex items-stretch border border-[#0A0A0A] bg-white">
          <input
            readOnly
            value={referralUrl}
            data-testid="referral-link-input"
            className="flex-1 px-4 py-3 text-sm font-mono-pf text-[#0A0A0A] bg-white focus:outline-none truncate"
            onFocus={(e) => e.target.select()}
          />
          <button
            type="button"
            onClick={onCopy}
            data-testid="referral-copy-button"
            className="px-4 bg-[#0A0A0A] text-white hover:bg-[#0055FF] transition-colors flex items-center gap-2 text-sm font-semibold"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onShare}
            data-testid="referral-share-button"
            className="btn-secondary text-sm"
          >
            <Share2 className="h-4 w-4" /> Share
          </button>
          <a
            href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
              "I'm getting early access to Cadence AI for boutique gyms. Skip the line with my link:"
            )}&url=${encodeURIComponent(referralUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="referral-twitter"
            className="btn-ghost text-sm"
          >
            Post on X →
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(
              `I'm getting early access to Cadence AI. Skip the line: ${referralUrl}`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="referral-whatsapp"
            className="btn-ghost text-sm"
          >
            Send on WhatsApp →
          </a>
        </div>
      </div>

      <div className="mt-8 flex items-center justify-between pt-6 border-t border-[#E5E7EB]">
        <span className="text-xs text-[#4B4B4B]">
          Referral code:{" "}
          <span className="font-mono-pf font-bold text-[#0A0A0A]">{entry.referral_code}</span>
        </span>
        <button
          type="button"
          onClick={onReset}
          className="btn-ghost text-sm"
          data-testid="waitlist-add-another"
        >
          Submit another →
        </button>
      </div>
    </div>
  );
}

function Stat({ label, value, sub, icon: Icon }) {
  return (
    <div className="p-5 border-r last:border-r-0 border-[#E5E7EB] last:border-r-0">
      <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#4B4B4B] font-semibold">
        {Icon && <Icon className="h-3 w-3" />}
        {label}
      </div>
      <div className="font-display text-3xl font-bold tracking-tight mt-1 text-[#0A0A0A]">
        {value}
      </div>
      {sub && <div className="text-[10px] text-[#0055FF] mt-1 font-semibold uppercase tracking-widest">{sub}</div>}
    </div>
  );
}

function Field({ id, label, children, className = "" }) {
  return (
    <div className={className}>
      <Label
        htmlFor={id}
        className="text-xs font-bold uppercase tracking-widest text-[#0A0A0A] mb-2 block"
      >
        {label}
      </Label>
      {children}
    </div>
  );
}

function Bullet({ children }) {
  return (
    <div className="flex items-start gap-3">
      <span className="mt-2 h-1.5 w-1.5 bg-[#0055FF] flex-shrink-0" />
      <span>{children}</span>
    </div>
  );
}
