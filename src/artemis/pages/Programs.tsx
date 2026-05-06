"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "@/artemis/router";
import { ArrowRight } from "lucide-react";
import { programsData } from "@/artemis/data/programs";
import { ReviewSection } from "@/artemis/components/ReviewSection";

/* ── Hero metric cards (right column) ── */
const heroMetrics = [
  { value: "4", label: "Active Programs" },
  { value: "1,000+", label: "Operators Deployed" },
  { value: "9", label: "Civilizational Fields" },
];

/* ── Aggregate stats for centered numbers section ── */
const aggregateStats = [
  { value: "$620K", label: "Max funding package per company" },
  { value: "75%", label: "Follow-on funding success rate" },
  { value: "190", label: "Hub locations on the Route" },
  { value: "24mo", label: "Longest program deployment cycle" },
];

/* ── Per-program tint colors for bento cards ── */
const programTintMap: Record<string, string> = {
  "xhansa-fellowship": "bg-[#111111]/5",
  "xcelero-accelerator": "bg-[#FFD700]/5",
  "inception-studios": "bg-[#00C3C3]/5",
  "quest-fellowship": "bg-[#6366F1]/5",
};

const programHoverTintMap: Record<string, string> = {
  "xhansa-fellowship": "bg-[#111111]/10",
  "xcelero-accelerator": "bg-[#FFD700]/10",
  "inception-studios": "bg-[#00C3C3]/10",
  "quest-fellowship": "bg-[#6366F1]/10",
};

const programBorderHoverMap: Record<string, string> = {
  "xhansa-fellowship": "hover:border-[#111111]/30",
  "xcelero-accelerator": "hover:border-[#FFD700]/40",
  "inception-studios": "hover:border-[#00C3C3]/40",
  "quest-fellowship": "hover:border-[#6366F1]/40",
};

/* ══════════════════════════════════════════════════════════════════════════
   PROGRAMS PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function Programs() {
  return (
    <div className="bg-white text-[#111111]">
      <HeroSection />
      <ProgramShowcase />
      <NumbersSection />
      <CTASection />
      <ReviewSection title="Tactical 0-1 breakdowns to help you assemble a better timeline" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HERO — Light bg, left heading + right stat cards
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
        {/* Left: label + heading + paragraph */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-7"
        >
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00] mb-6 block">
            Programs
          </span>

          <h1 className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-6">
            The engine of
            <br />
            transformation
          </h1>

          <p className="text-[16px] md:text-[18px] leading-[1.7] text-[#111111]/60 font-medium max-w-lg">
            We operate as a Civilizational Venturing Platform, not a fund. Our
            programs are high-intensity pathways designed for different stages of
            the beginnings of progress.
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
   PROGRAM SHOWCASE — 2x2 Bento grid of visual cards
   ══════════════════════════════════════════════════════════════════════════ */
function ProgramShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mb-12 md:mb-16"
        >
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00]">
            The Strata
          </span>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {programsData.map((program, idx) => (
            <BentoCard key={program.id} program={program} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Single Bento Card (2x2 grid cell) ── */
function BentoCard({
  program,
  index,
}: {
  program: (typeof programsData)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });
  const Icon = program.icon;

  const tintClass = programTintMap[program.id] ?? "bg-[#111111]/5";
  const hoverTintClass = programHoverTintMap[program.id] ?? "hover:bg-[#111111]/10";
  const hoverBorderClass = programBorderHoverMap[program.id] ?? "hover:border-[#111111]/30";

  /* Build a compact detail strip from the details array */
  const detailStrip = program.details
    .map((d) => d.value)
    .join(" \u00B7 ");

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
    >
      <Link
        to={`/programs/${program.id}`}
        className={`group relative block border border-[#111111]/10 ${hoverBorderClass} ${tintClass} ${hoverTintClass} p-6 md:p-8 lg:p-10 transition-all duration-300 min-h-[340px] md:min-h-[400px] flex flex-col`}
      >
        {/* Icon circle */}
        <div
          className={`w-14 h-14 md:w-16 md:h-16 rounded-full ${program.color} flex items-center justify-center text-white shrink-0 mb-6 group-hover:scale-110 transition-transform duration-300`}
        >
          <Icon className="w-6 h-6 md:w-7 md:h-7" />
        </div>

        {/* Title */}
        <h3 className="text-[24px] md:text-[30px] lg:text-[36px] font-display font-medium tracking-[-0.02em] leading-[1.1] mb-2 group-hover:text-[#FF4D00] transition-colors duration-300">
          {program.title}
        </h3>

        {/* Tagline */}
        <p className="text-[14px] md:text-[16px] text-[#111111]/40 font-display font-medium tracking-tight mb-4">
          {program.tagline}
        </p>

        {/* Description (truncated to 3 lines) */}
        <p className="text-[14px] md:text-[16px] text-[#111111]/60 font-medium leading-[1.7] line-clamp-3 mb-6">
          {program.desc}
        </p>

        {/* Spacer to push detail strip + arrow to bottom */}
        <div className="mt-auto" />

        {/* Detail strip */}
        <div className="flex items-center gap-1 flex-wrap">
          <span className="text-[11px] md:text-[12px] font-mono font-bold tracking-widest uppercase text-[#111111]/30">
            {detailStrip}
          </span>
        </div>

        {/* Circular arrow button — bottom-right */}
        <div className="absolute bottom-6 right-6 md:bottom-8 md:right-8 lg:bottom-10 lg:right-10">
          <div className="w-12 h-12 md:w-14 md:h-14 rounded-full border border-[#111111]/10 flex items-center justify-center group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] group-hover:text-white transition-all duration-300 text-[#111111]/40">
            <ArrowRight className="w-5 h-5 md:w-6 md:h-6 group-hover:translate-x-0.5 transition-transform duration-300" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   NUMBERS SECTION — Horizontal scrolling strip with bordered cards
   ══════════════════════════════════════════════════════════════════════════ */
function NumbersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10 bg-[#FAFAFA]"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00]">
            By the numbers
          </span>
        </motion.div>

        {/* Mobile: horizontal scroll strip — Desktop: 4-column grid */}
        <div className="flex gap-4 overflow-x-auto pb-4 md:pb-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible scrollbar-thin">
          {aggregateStats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="border border-[#111111]/10 bg-white p-6 md:p-8 min-w-[220px] lg:min-w-0 shrink-0 lg:shrink transition-colors duration-300 hover:border-[#111111]/20 hover:bg-white/80"
            >
              <div className="text-[40px] sm:text-[48px] md:text-[56px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[1] mb-3">
                {stat.value}
              </div>
              <div className="text-[13px] md:text-[15px] leading-[1.5] text-[#111111]/50 font-medium">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   CTA SECTION — Dark bg, application deadline (no italics)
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
            Ready to take the
            <br />
            beginning seriously?
          </h2>
          <p className="text-[15px] md:text-[17px] text-white/50 font-medium leading-[1.6] max-w-md mb-10">
            Applications are currently open for the xHansa Fellowship and the
            xCelero Accelerator. Cohort 2026 is forming now.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              to="/programs"
              className="inline-flex items-center justify-center gap-3 px-10 py-5 bg-[#FF4D00] text-white text-[12px] font-bold tracking-widest uppercase hover:bg-white hover:text-[#111111] transition-colors"
            >
              Apply for Cohort 2026
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/approach"
              className="inline-flex items-center justify-center px-10 py-5 border border-white/20 text-white text-[12px] font-bold tracking-widest uppercase hover:bg-white hover:text-[#111111] transition-colors"
            >
              Review Program Directives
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
            Applications are currently open for the xHansa Fellowship and the
            xCelero Accelerator.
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
