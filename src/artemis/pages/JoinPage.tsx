"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "@/artemis/router";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Rocket,
  Coins,
  Handshake,
  UserPlus,
  CheckCircle,
} from "lucide-react";

/* ── Data ── */

const heroMetrics = [
  { value: "190", label: "Hub Locations on the Route" },
  { value: "1,000+", label: "Open Seats Cohort 2026" },
  { value: "63", label: "Countries in the Network" },
];

const pathways = [
  {
    id: "founders",
    icon: Rocket,
    label: "Founders",
    title: "For Founders",
    description:
      "Apply to our commercialization programs and gain access to infrastructure, capital, and a peer network across 190 hubs on the Route. Whether you're at prototype stage or post-revenue, there's a pathway built for where you are.",
    detail:
      "Quest Fellowship · xCelero Accelerator · M1 Core Residency · XEmbassy Drop-in",
  },
  {
    id: "investors",
    icon: Coins,
    label: "Investors",
    title: "For Investors",
    description:
      "Join the LP network or participate in SPV syndicates alongside institutional partners. Our capital vehicles are structured for the realities of building in the Global South — patient, aligned, and route-connected.",
    detail:
      "SPV Syndicates · Dedicated Funds · Continuous Capital Flow · Non-Dilutive Desk",
  },
  {
    id: "partners",
    icon: Handshake,
    label: "Partners",
    title: "For Partners",
    description:
      "Co-design commercialization programs with industry and government partners. Host an XEmbassy node. Provide market access, pilot opportunities, and first-customer contracts to ventures on the Route.",
    detail:
      "Government Programs · Industry Partnerships · XEmbassy Node Hosting · Living Labs",
  },
  {
    id: "talent",
    icon: UserPlus,
    label: "Talent",
    title: "For Talent",
    description:
      "Join the operator network across the Route. Fellowship positions, venture-in-residence roles, and specialized positions in deep tech, climate, and critical infrastructure across 63 countries.",
    detail:
      "Quest Fellowship · Operator Network · Venture-in-Residence · Route Deployments",
  },
];

const processSteps = [
  {
    step: "01",
    title: "Express Interest",
    desc: "A brief application or referral from someone within the XEmbassy network. No decks required at this stage — just tell us what you're building and why it matters.",
  },
  {
    step: "02",
    title: "Deep Conversation",
    desc: "We spend three to five hours in real dialogue about your core technical insight, the bottleneck you're addressing, and the architecture you've chosen. Not a pitch — a conversation.",
  },
  {
    step: "03",
    title: "Onboarding",
    desc: "Join the Route. Access M1 Core campuses, XEmbassy nodes, and distributed living labs. Deploy into programs, connect with peers, and start building at the frontier.",
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   JOIN PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function JoinPage() {
  return (
    <div className="bg-white text-[#111111]">
      <HeroSection />
      <PathwaysSection />
      <ProcessSection />
      <ApplicationFormSection />
      <CTASection />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HERO — Light bg, 7+5 grid (NEWLAB style, matching Programs page)
   ══════════════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#FAFAFA] py-16 md:py-24 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: label + heading + para */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00] mb-6 block">
            Join xCelero
          </span>

          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-6">
            Build where it
            <br />
            <span className="text-[#111111]/40">
              matters most
            </span>
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#111111]/60 font-medium max-w-lg">
            The xCelero ecosystem is not a directory — it&apos;s a living
            infrastructure for people building at the frontier of critical
            technology. Whether you&apos;re a founder, investor, partner, or
            operator, there&apos;s a place on the Route for you.
          </p>
        </motion.div>

        {/* Right: metric cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="lg:col-span-5 flex flex-col"
        >
          {heroMetrics.map((metric, i) => (
            <div
              key={i}
              className={`py-6 ${
                i > 0 ? "border-t border-[#111111]/10" : ""
              }`}
            >
              <div className="text-[40px] sm:text-[48px] md:text-[56px] font-display font-medium tracking-[-0.03em] leading-[1] mb-2">
                {metric.value}
              </div>
              <div className="text-[13px] md:text-[15px] text-[#111111]/50 font-medium leading-[1.5]">
                {metric.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PATHWAYS — "How to Join" — centered label + heading, expandable accordion
   ══════════════════════════════════════════════════════════════════════════ */
function PathwaysSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6">
            How to Join
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-6">
            Four pathways,{" "}
            <span className="text-[#111111]/40">
              one Route
            </span>
          </h2>
          <p className="text-[17px] md:text-[19px] text-[#111111]/50 font-medium leading-relaxed">
            Every role in the ecosystem is connected. Founders need capital,
            capital needs deal flow, deal flow needs infrastructure, and
            infrastructure needs operators.
          </p>
        </motion.div>

        {/* Accordion rows */}
        <div className="max-w-5xl mx-auto">
          <div className="border-t border-[#111111]/10">
            {pathways.map((pathway, idx) => (
              <PathwayRow key={pathway.id} pathway={pathway} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Single Pathway Row (expandable accordion) ── */
function PathwayRow({
  pathway,
  index,
}: {
  pathway: (typeof pathways)[number];
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const Icon = pathway.icon;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      className="border-b border-[#111111]/10"
    >
      {/* Toggle header */}
      <button
        suppressHydrationWarning
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-6 md:py-8 text-left group"
      >
        <div className="flex items-center gap-4 md:gap-6">
          {/* Index number */}
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#111111]/30">
            {String(index + 1).padStart(2, "0")}
          </span>

          {/* Icon */}
          <div className="w-10 h-10 rounded-full bg-[#FF4D00] flex items-center justify-center text-white shrink-0">
            <Icon className="w-4 h-4" />
          </div>

          {/* Title + label */}
          <div>
            <h3 className="text-[20px] md:text-[24px] lg:text-[28px] font-display font-medium tracking-tight group-hover:text-[#FF4D00] transition-colors">
              {pathway.title}
            </h3>
            <p className="text-[13px] md:text-[15px] text-[#111111]/40 hidden sm:block">
              {pathway.label}
            </p>
          </div>
        </div>

        {/* Chevron */}
        <div className="text-[#111111]/30 group-hover:text-[#111111]/60 transition-colors shrink-0 ml-4">
          {isOpen ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>

      {/* Expandable content */}
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.35, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <div className="pb-8 md:pb-12 pl-0 md:pl-[72px]">
          <div className="grid md:grid-cols-12 gap-8 md:gap-12">
            {/* Description */}
            <div className="md:col-span-7 space-y-6">
              <p className="text-[15px] md:text-[17px] text-[#111111]/60 font-medium leading-[1.7]">
                {pathway.description}
              </p>

              <Link
                to="/programs"
                className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF4D00] hover:text-[#111111] transition-colors group/link"
              >
                Explore {pathway.label} Programs
                <ArrowRight className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Detail */}
            <div className="md:col-span-5">
              <div className="border-t border-[#111111]/10 pt-6">
                <div className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#111111]/30 mb-3">
                  Included Pathways
                </div>
                <p className="text-[15px] md:text-[17px] text-[#111111]/60 font-medium leading-[1.7]">
                  {pathway.detail}
                </p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PROCESS — "The Process" — centered 3-step grid (like Approach HowWeWork)
   ══════════════════════════════════════════════════════════════════════════ */
function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#FAFAFA] border-b border-[#111111]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6">
            The Process
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[60px] font-display font-medium tracking-tight leading-[1.05] mb-6">
            Three steps to the{" "}
            <span className="text-[#111111]/40">
              Route
            </span>
          </h2>
          <p className="text-[17px] md:text-[19px] text-[#111111]/50 font-medium leading-relaxed">
            Our onboarding is deliberately rigorous — because the people who
            belong here don&apos;t need convincing, they need a path.
          </p>
        </motion.div>

        {/* 3-step grid */}
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-0">
            {processSteps.map((step, i) => (
              <ProcessCard key={i} step={step} index={i} />
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="text-center mt-16 md:mt-24"
        >
          <Link
            to="/programs"
            className="group inline-flex items-center gap-6 px-10 py-5 bg-[#111111] text-white text-[12px] font-bold tracking-[0.2em] uppercase hover:bg-[#FF4D00] transition-all"
          >
            Start an Application{" "}
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function ProcessCard({
  step,
  index,
}: {
  step: (typeof processSteps)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className={`border-t border-[#111111]/10 pt-10 pb-10 ${
        index > 0 ? "md:border-l md:pl-8" : ""
      }`}
    >
      <div className="text-[10px] font-mono font-bold tracking-[0.2em] text-[#FF4D00] mb-6">
        STEP {step.step}
      </div>
      <h3 className="text-[24px] md:text-[28px] font-display font-medium tracking-tight leading-[1.15] mb-6">
        {step.title}
      </h3>
      <p className="text-[15px] md:text-[16px] text-[#111111]/55 font-medium leading-[1.7]">
        {step.desc}
      </p>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   APPLICATION FORM — Newlab-style tabbed form
   ══════════════════════════════════════════════════════════════════════════ */

const locationOptions = [
  "Lagos",
  "Nairobi",
  "Cairo",
  "Kigali",
  "Cape Town",
  "Kinshasa",
  "Casablanca",
  "Dubai",
  "London",
  "Unsure / Remote",
];

const roleOptions = [
  "CEO / Co-CEO",
  "CTO / Co-CTO",
  "COO",
  "CSO",
  "Other C-Suite",
  "Founder in Residence",
  "Technical Lead",
];

const referralOptions = [
  "LinkedIn",
  "X (Twitter)",
  "Referral",
  "Conference / Event",
  "Web Search",
  "Media / Press",
  "Other",
];

const partnerTypeOptions = [
  "Institutional Investor",
  "Angel Investor",
  "Corporate Partner",
  "Government Partner",
  "Academic Partner",
  "Other",
];

function ApplicationFormSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeTab, setActiveTab] = useState<"founder" | "partner">("founder");
  const [submitted, setSubmitted] = useState(false);

  /* ── Founder form state ── */
  const [fData, setFData] = useState({
    firstName: "",
    lastName: "",
    linkedin: "",
    company: "",
    website: "",
    email: "",
    location: "",
    pitchDeck: "",
    role: "",
    whyJoin: "",
    referral: "",
  });

  /* ── Partner form state ── */
  const [pData, setPData] = useState({
    fullName: "",
    organization: "",
    email: "",
    linkedin: "",
    type: "",
    referral: "",
    anythingElse: "",
  });

  const fUpdate = (field: string, value: string) =>
    setFData((p) => ({ ...p, [field]: value }));
  const pUpdate = (field: string, value: string) =>
    setPData((p) => ({ ...p, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <section className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#FAFAFA] border-t border-b border-[#111111]/10">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="max-w-2xl mx-auto text-center py-16"
        >
          <CheckCircle className="w-16 h-16 text-[#FF4D00] mx-auto mb-6" />
          <h3 className="text-[28px] md:text-[36px] font-display font-medium tracking-tight mb-4">
            Application Received
          </h3>
          <p className="text-[15px] md:text-[17px] text-[#111111]/60 font-medium leading-[1.7] max-w-md mx-auto mb-8">
            Thank you for your interest in xCelero Labs. Our team will review
            your submission and reach out within 5–7 business days.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setFData({
                firstName: "",
                lastName: "",
                linkedin: "",
                company: "",
                website: "",
                email: "",
                location: "",
                pitchDeck: "",
                role: "",
                whyJoin: "",
                referral: "",
              });
              setPData({
                fullName: "",
                organization: "",
                email: "",
                linkedin: "",
                type: "",
                referral: "",
                anythingElse: "",
              });
            }}
            className="text-[12px] font-bold tracking-widest uppercase text-[#FF4D00] hover:text-[#111111] transition-colors"
          >
            Submit Another Application
          </button>
        </motion.div>
      </section>
    );
  }

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#FAFAFA] border-t border-b border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-12 md:mb-16"
        >
          <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6">
            Apply
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-6">
            Join xCelero Labs
          </h2>
          <p className="text-[17px] md:text-[19px] text-[#111111]/50 font-medium leading-relaxed">
            Tell us about yourself and what you&apos;re building. We review every
            application personally — no black boxes, no auto-rejects.
          </p>
        </motion.div>

        {/* ── Tab Switcher ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-0 max-w-2xl mx-auto mb-12 md:mb-16"
        >
          <button
            type="button"
            onClick={() => setActiveTab("founder")}
            className={`flex-1 py-4 px-6 text-[11px] sm:text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-center transition-all border border-[#111111]/10 ${
              activeTab === "founder"
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-transparent text-[#111111]/50 hover:text-[#111111]/70 border-[#111111]/10"
            }`}
          >
            I Am a Startup Founder
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("partner")}
            className={`flex-1 py-4 px-6 text-[11px] sm:text-[12px] font-mono font-bold tracking-[0.15em] uppercase text-center transition-all border border-[#111111]/10 ${
              activeTab === "partner"
                ? "bg-[#111111] text-white border-[#111111]"
                : "bg-transparent text-[#111111]/50 hover:text-[#111111]/70 border-[#111111]/10"
            }`}
          >
            I Am Looking to Partner or Invest
          </button>
        </motion.div>

        {/* ── Forms ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          className="max-w-2xl mx-auto"
        >
          {activeTab === "founder" ? (
            <form onSubmit={handleSubmit}>
              {/* Row: First Name + Last Name */}
              <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 mb-6">
                <FormField label="First Name" required>
                  <input
                    type="text"
                    value={fData.firstName}
                    onChange={(e) => fUpdate("firstName", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="First name"
                    required
                  />
                </FormField>
                <FormField label="Last Name" required>
                  <input
                    type="text"
                    value={fData.lastName}
                    onChange={(e) => fUpdate("lastName", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="Last name"
                    required
                  />
                </FormField>
              </div>

              {/* Founder(s) LinkedIn URL */}
              <div className="mb-6">
                <FormField label="Founder(s) LinkedIn URL" required>
                  <input
                    type="url"
                    value={fData.linkedin}
                    onChange={(e) => fUpdate("linkedin", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="www.linkedin.com/in/"
                    required
                  />
                </FormField>
              </div>

              {/* Company Name */}
              <div className="mb-6">
                <FormField label="Company Name" required>
                  <input
                    type="text"
                    value={fData.company}
                    onChange={(e) => fUpdate("company", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="Your company name"
                    required
                  />
                </FormField>
              </div>

              {/* Company Website URL */}
              <div className="mb-6">
                <FormField label="Company Website URL">
                  <input
                    type="text"
                    value={fData.website}
                    onChange={(e) => fUpdate("website", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="www.yourcompany.com"
                  />
                </FormField>
              </div>

              {/* Email */}
              <div className="mb-6">
                <FormField label="Email" required>
                  <input
                    type="email"
                    value={fData.email}
                    onChange={(e) => fUpdate("email", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="you@company.com"
                    required
                  />
                </FormField>
              </div>

              {/* Membership Location */}
              <div className="mb-6">
                <FormField label="Membership Location" required>
                  <SelectField
                    value={fData.location}
                    onChange={(v) => fUpdate("location", v)}
                    options={locationOptions}
                    placeholder="Select location"
                    required
                  />
                </FormField>
              </div>

              {/* Pitch Deck URL */}
              <div className="mb-6">
                <FormField label="Company Pitch Deck URL (Please Ensure Open Access)" required>
                  <input
                    type="url"
                    value={fData.pitchDeck}
                    onChange={(e) => fUpdate("pitchDeck", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="https://drive.google.com/..."
                    required
                  />
                </FormField>
              </div>

              {/* Role */}
              <div className="mb-6">
                <FormField label="Your Role" required>
                  <SelectField
                    value={fData.role}
                    onChange={(v) => fUpdate("role", v)}
                    options={roleOptions}
                    placeholder="Select role"
                    required
                  />
                </FormField>
              </div>

              {/* Why Join */}
              <div className="mb-6">
                <FormField label="Why Does Your Company Want to Join xCelero?" required>
                  <textarea
                    value={fData.whyJoin}
                    onChange={(e) => fUpdate("whyJoin", e.target.value)}
                    className="w-full bg-transparent border border-[#111111]/20 focus:border-[#111111] outline-none p-4 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors min-h-[120px] resize-y"
                    placeholder="I want to join xCelero because..."
                    required
                  />
                </FormField>
              </div>

              {/* How Did You Hear */}
              <div className="mb-10">
                <FormField label="How Did You Hear About xCelero?" required>
                  <SelectField
                    value={fData.referral}
                    onChange={(v) => fUpdate("referral", v)}
                    options={referralOptions}
                    placeholder="Select source"
                    required
                  />
                </FormField>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-5 bg-[#111111] text-white text-[12px] font-mono font-bold tracking-widest uppercase hover:bg-[#FF4D00] transition-colors"
              >
                Submit Application
              </button>

              <p className="mt-6 text-[12px] text-[#111111]/40 font-medium leading-[1.6] text-center">
                By submitting this form you agree to our{" "}
                <a
                  href="#"
                  className="underline hover:text-[#FF4D00] transition-colors"
                >
                  Privacy Policy
                </a>
                . Your contact information will only be used to communicate about
                your application and xCelero programs.
              </p>
            </form>
          ) : (
            /* ── Partner / Invest Form ── */
            <form onSubmit={handleSubmit}>
              {/* Full Name */}
              <div className="mb-6">
                <FormField label="Full Name" required>
                  <input
                    type="text"
                    value={pData.fullName}
                    onChange={(e) => pUpdate("fullName", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="Your full name"
                    required
                  />
                </FormField>
              </div>

              {/* Organization */}
              <div className="mb-6">
                <FormField label="Organization" required>
                  <input
                    type="text"
                    value={pData.organization}
                    onChange={(e) => pUpdate("organization", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="Your organization"
                    required
                  />
                </FormField>
              </div>

              {/* Email */}
              <div className="mb-6">
                <FormField label="Email" required>
                  <input
                    type="email"
                    value={pData.email}
                    onChange={(e) => pUpdate("email", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="you@organization.com"
                    required
                  />
                </FormField>
              </div>

              {/* LinkedIn URL */}
              <div className="mb-6">
                <FormField label="LinkedIn URL">
                  <input
                    type="text"
                    value={pData.linkedin}
                    onChange={(e) => pUpdate("linkedin", e.target.value)}
                    className="w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors"
                    placeholder="www.linkedin.com/in/"
                  />
                </FormField>
              </div>

              {/* Type */}
              <div className="mb-6">
                <FormField label="Type" required>
                  <SelectField
                    value={pData.type}
                    onChange={(v) => pUpdate("type", v)}
                    options={partnerTypeOptions}
                    placeholder="Select type"
                    required
                  />
                </FormField>
              </div>

              {/* How Did You Hear */}
              <div className="mb-6">
                <FormField label="How Did You Hear About xCelero?" required>
                  <SelectField
                    value={pData.referral}
                    onChange={(v) => pUpdate("referral", v)}
                    options={referralOptions}
                    placeholder="Select source"
                    required
                  />
                </FormField>
              </div>

              {/* Anything Else */}
              <div className="mb-10">
                <FormField label="Anything Else?">
                  <textarea
                    value={pData.anythingElse}
                    onChange={(e) => pUpdate("anythingElse", e.target.value)}
                    className="w-full bg-transparent border border-[#111111]/20 focus:border-[#111111] outline-none p-4 text-[15px] font-medium placeholder:text-[#111111]/30 transition-colors min-h-[120px] resize-y"
                    placeholder="Anything you'd like us to know..."
                  />
                </FormField>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-5 bg-[#111111] text-white text-[12px] font-mono font-bold tracking-widest uppercase hover:bg-[#FF4D00] transition-colors"
              >
                Submit Inquiry
              </button>

              <p className="mt-6 text-[12px] text-[#111111]/40 font-medium leading-[1.6] text-center">
                By submitting this form you agree to our{" "}
                <a
                  href="#"
                  className="underline hover:text-[#FF4D00] transition-colors"
                >
                  Privacy Policy
                </a>
                . Your contact information will only be used to communicate about
                partnership opportunities and xCelero programs.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ── Form Field Wrapper ── */
function FormField({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="block text-[10px] font-mono font-bold tracking-widest uppercase text-[#111111]/50 mb-2">
        {label}
        {required && <span className="text-[#FF4D00] ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

/* ── Custom Select Dropdown ── */
function SelectField({
  value,
  onChange,
  options,
  placeholder,
  required,
}: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
  required?: boolean;
}) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full bg-transparent border-b border-[#111111]/20 focus:border-[#111111] outline-none py-3 text-[15px] font-medium text-left flex items-center justify-between transition-colors ${
          !value ? "text-[#111111]/30" : "text-[#111111]"
        }`}
      >
        <span>{value || placeholder}</span>
        <ChevronDown
          className={`w-4 h-4 text-[#111111]/30 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Hidden native select for form validation */}
      {required && (
        <select
          value={value}
          onChange={() => {}}
          required
          className="sr-only"
          tabIndex={-1}
        >
          <option value="">{placeholder}</option>
          {options.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      )}

      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.15 }}
          className="absolute z-50 top-full left-0 right-0 mt-1 bg-white border border-[#111111]/10 shadow-lg max-h-64 overflow-y-auto"
        >
          {options.map((opt) => (
            <button
              key={opt}
              type="button"
              onClick={() => {
                onChange(opt);
                setIsOpen(false);
              }}
              className={`w-full text-left px-4 py-3 text-[14px] font-medium transition-colors hover:bg-[#FAFAFA] hover:text-[#FF4D00] ${
                value === opt
                  ? "text-[#FF4D00] bg-[#FF4D00]/5"
                  : "text-[#111111]/70"
              }`}
            >
              {opt}
            </button>
          ))}
        </motion.div>
      )}
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CTA SECTION — Dark bg (matching Programs CTA)
   ══════════════════════════════════════════════════════════════════════════ */
function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#111111] text-white py-16 md:py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        {/* Left: CTA heading + buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-[28px] sm:text-[40px] md:text-[56px] font-display font-medium tracking-[-0.03em] leading-[0.95] mb-6">
            The map is already drawn.
            <br />
            <span className="text-white/40">
              Walk it.
            </span>
          </h2>
          <p className="text-[15px] md:text-[17px] text-white/50 font-medium leading-[1.6] max-w-md mb-10">
            The Route connects 190 hubs across 63 countries. Whether
            you&apos;re building, investing, or operating — there&apos;s a seat
            with your name on it. Cohort 2026 is forming now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#FF4D00] text-white text-[12px] font-bold tracking-widest uppercase hover:bg-white hover:text-[#111111] transition-colors"
              suppressHydrationWarning
            >
              Start Application
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/approach"
              className="inline-flex items-center justify-center px-10 py-5 border border-white/20 text-white text-[12px] font-bold tracking-widest uppercase hover:bg-white hover:text-[#111111] transition-colors"
              suppressHydrationWarning
            >
              Request Information
            </Link>
          </div>
        </motion.div>

        {/* Right: Deadline card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="border border-white/10 p-8 md:p-12 bg-white/5 backdrop-blur-sm"
        >
          <div className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00] mb-8">
            Next Deadline
          </div>
          <div className="text-3xl md:text-4xl font-display font-medium mb-4 tracking-tight uppercase">
            May 15th, 2026
          </div>
          <p className="text-white/40 font-medium leading-relaxed mb-8 text-[15px]">
            Applications for the xHansa Fellowship and xCelero Accelerator
            close on May 15th. Early submissions receive priority review and
            program placement.
          </p>
          <div className="pt-8 border-t border-white/10 flex justify-between items-center">
            <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white/30">
              Positions available
            </span>
            <span className="text-xl md:text-2xl font-display font-medium">
              1,000 Seats
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
