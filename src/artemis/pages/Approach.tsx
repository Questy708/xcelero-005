"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Plus, Minus, ArrowRight, ChevronDown } from "lucide-react";
import { Link } from "@/artemis/router";
import { ReviewSection } from "@/artemis/components/ReviewSection";

/* ── Hero metric cards (right column) ── */
const heroMetrics = [
  { value: "500+", label: "Companies Backed" },
  { value: "3-5 hrs", label: "Per Deep Diligence" },
  { value: "$1-7M", label: "Initial Investment Range" },
];

/* ── Data ── */

const traits = [
  {
    title: "Believe in the art of the pick",
    desc: "There's a popular narrative that a startup's first few years are for moving fast and finding ways out of tough problems later. We're firm believers in taking beginnings seriously, in slowing down to speed up. A high degree of startup mortality is baked in at the beginning, so being a good picker of technology, market, and architecture is vastly underrated."
  },
  {
    title: "Embrace their extremes",
    desc: "We don't back well-rounded founders. We seek people who have one or two outlier abilities, areas where they have a shot at being the best in the world. This is what allows them to see opportunities others miss, solve problems others can't crack, and work with a drive that others don't match."
  },
  {
    title: "Go unreasonably deep",
    desc: "There's a particular kind of intensity we look for — a relentless drive that goes far beyond surface insights or hard work. It's curiosity that crosses over into obsession but reads more \"learn-it-all\" than \"know-it-all.\" It means full immersion in materials science when starting an energy company or working on the factory floor to live the pain of industrial bottlenecks."
  }
];

const howWeWork = [
  {
    step: "01",
    title: "Deep Diligence",
    desc: "We spend three to five hours with every team before making a decision. Not slideshows — real conversations about your core technical insight, the specific bottleneck you're addressing, and the architecture you've chosen to solve it."
  },
  {
    step: "02",
    title: "Conviction-Led Investment",
    desc: "We invest based on conviction in the founding team and their thesis, not momentum or social proof. Our decisions are made by the people who'll work closest with you — no investment committees, no off-site partners weighing in."
  },
  {
    step: "03",
    title: "Hands-On Foundation Building",
    desc: "After investing, we embed. From your first hire to your first revenue milestone, we operate alongside you — not as consultants, but as co-builders who've been in the trenches of early-stage company construction before."
  }
];

const faqs = [
  { category: "Timing", q: "Is it ever too early to approach xCelero about investing?", a: "No, it's never too early to reach out. We don't see divisions between angel, pre-seed and seed — we're interested across the board." },
  { category: "Timing", q: "What if I'm still employed elsewhere?", a: "Absolutely reach out. We regularly meet with future proto-citizens who are in exactly this position, months away from making the official leap." },
  { category: "Timing", q: "What if I've already raised from angels or a pre-seed fund — is it too late?", a: "Of course not. While we're usually the first money in, we've worked with a number of teams that raised a small round before coming to us." },
  { category: "Timing", q: "Do I need customers and revenue?", a: "Nope. Many of our 500+ companies came to us when they were a couple of people with an idea and a lab." },
  { category: "Timing", q: "I'm raising my Series B or Series C — should I contact you?", a: "Nope. We're explicitly focused on the foundation phase." },
  { category: "Decision making", q: "What does xCelero look for in a thesis?", a: "Above all, we look for compelling and contrarian insight into how infrastructure works." },
  { category: "Decision making", q: "How do you weigh different criteria in your decision-making process?", a: "The biggest factor in our decision-making is always the founding team. How innovative, resourceful and resilient are you?" },
  { category: "Where we invest", q: "Does xCelero only invest in particular areas or industries?", a: "We focus heavily on the 13 Critical Domains—from energy generation and biotech to cognitive systems and hypersonics." },
  { category: "Where we invest", q: "Do you invest in companies located outside of major tech hubs?", a: "Yes! Our flexible constellation spans 190 XHansa Hubs across the globe." },
  { category: "Where we invest", q: "Do you invest outside of the United States?", a: "We tend to focus on companies based in the U.S. or allied sovereign zones." },
  { category: "Process", q: "What does your investment process look like?", a: "Our process is rigorous but fast. We like to spend at least three to five hours on any company before we make a final decision." },
  { category: "Process", q: "What's the best way to get on your radar?", a: "A direct referral from someone within the XEmbassy network works best, but cold outreach with a strong technical whitepaper is highly welcome." },
  { category: "Process", q: "How should I prep for your partner meeting?", a: "We recommend focusing on your core technical insight, the specific civilizational bottleneck you are addressing." },
  { category: "Terms", q: "How much do you usually invest in a new company?", a: "Our initial investments typically range from $1 million to $7 million." },
  { category: "Terms", q: "Do you have strict ownership requirements?", a: "Unlike some traditional funds that require 20 to 25% ownership, we don't." },
  { category: "Terms", q: "Will xCelero only invest if you can lead the round?", a: "No. We don't care about terms like lead, co-lead or follow." }
];

const categories = ["Timing", "Decision making", "Where we invest", "Process", "Terms"];

/* ══════════════════════════════════════════════════════════════════════════
   APPROACH PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function Approach() {
  return (
    <div className="bg-white text-[#111111]">
      <HeroSection />
      <WhoWeBackSection />
      <HowWeWorkSection />
      <FaqSection />
      <ReviewSection title="Hard-won wisdom from xCelero founders:" />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HERO — Full-width cinematic hero (Deep Dive editorial style)
   ══════════════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="bg-[#111111] py-20 md:py-28 lg:py-36 px-6 md:px-12 lg:px-20"
    >
      <div className="w-full max-w-[1400px] mx-auto text-center">
        {/* Orange label */}
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-[10px] font-mono font-bold tracking-widest uppercase text-[#FF4D00] mb-8 block"
        >
          Our Approach
        </motion.span>

        {/* Large white heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
          className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[88px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-8 text-white"
        >
          You&apos;re not for everyone.
          <br />
          <span className="text-white/30">Neither are we.</span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
          className="text-[16px] md:text-[18px] leading-[1.7] text-white/60 font-medium max-w-xl mx-auto mb-16 md:mb-20"
        >
          We back founders who go unreasonably deep to get their beginnings right.
        </motion.p>

        {/* Stats ticker strip */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center justify-center gap-0 sm:divide-x sm:divide-white/10"
        >
          {heroMetrics.map((metric, i) => (
            <div
              key={i}
              className={`py-6 sm:py-0 sm:px-10 md:px-16 first:pl-0 last:pr-0 text-center ${
                i > 0 ? "sm:border-l sm:border-white/10" : ""
              }`}
            >
              <div className="text-[36px] sm:text-[44px] md:text-[56px] font-display font-medium tracking-[-0.03em] leading-[1] mb-2 text-white">
                {metric.value}
              </div>
              <div className="text-[12px] md:text-[14px] text-white/40 font-medium leading-[1.5] uppercase tracking-wider">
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
   WHO WE BACK — Numbered card stack (Deep Dive editorial style)
   ══════════════════════════════════════════════════════════════════════════ */
function WhoWeBackSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Centered intro */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6">
            Who We Back
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[60px] font-display font-medium tracking-tight leading-[1.05] mb-6">
            The best founders have a few things <span className="text-[#111111]/40">in common</span>.
          </h2>
          <p className="text-[17px] md:text-[19px] text-[#111111]/50 font-medium leading-relaxed">
            We don&apos;t look for well-rounded resumes. We look for people with one or two outlier abilities and the conviction to go all the way.
          </p>
        </motion.div>

        {/* Numbered card stack */}
        <div className="max-w-4xl mx-auto flex flex-col gap-6">
          {traits.map((trait, i) => (
            <TraitCard key={i} trait={trait} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function TraitCard({ trait, index }: { trait: typeof traits[number]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 25 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="group relative border border-[#111111]/10 p-8 md:p-10 lg:p-12 hover:border-[#111111]/30 hover:bg-[#111111]/[0.02] transition-all duration-300"
    >
      {/* Orange accent line at top */}
      <div className="absolute top-0 left-8 md:left-10 lg:left-12 w-12 h-[2px] bg-[#FF4D00]" />

      {/* Watermark number */}
      <span className="absolute top-4 md:top-6 right-6 md:right-10 text-[80px] md:text-[120px] lg:text-[150px] font-display font-medium leading-none text-[#111111]/[0.04] select-none pointer-events-none">
        0{index + 1}
      </span>

      {/* Title */}
      <h3 className="text-[22px] md:text-[28px] lg:text-[34px] font-display font-medium tracking-tight leading-[1.15] mb-5 relative z-10 group-hover:text-[#FF4D00] transition-colors duration-300">
        {trait.title}
      </h3>

      {/* Description — always visible */}
      <p className="text-[16px] md:text-[18px] text-[#111111]/55 font-medium leading-[1.7] max-w-2xl relative z-10">
        {trait.desc}
      </p>

      {/* Decorative mark on last card */}
      {index === traits.length - 1 && (
        <div className="mt-8 text-[#FF4D00] relative z-10">
          <svg width="26" height="53" viewBox="0 0 26 53" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.02421 0.5L0 14.1035H8.64923V52.5H26V0.5H3.02421Z" fill="currentColor"></path>
          </svg>
        </div>
      )}
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HOW WE WORK — Vertical timeline (Deep Dive editorial style)
   ══════════════════════════════════════════════════════════════════════════ */
function HowWeWorkSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 px-6 md:px-12 lg:px-20 bg-[#FAFAFA] border-b border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Centered header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center max-w-3xl mx-auto mb-16 md:mb-24"
        >
          <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6">
            How We Work
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[60px] font-display font-medium tracking-tight leading-[1.05] mb-6">
            Rigorous, fast, <span className="text-[#111111]/40">and on your side</span>.
          </h2>
          <p className="text-[17px] md:text-[19px] text-[#111111]/50 font-medium leading-relaxed">
            Our process is designed to respect your time and get to conviction quickly — because the best founders don&apos;t wait.
          </p>
        </motion.div>

        {/* Vertical timeline */}
        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* The vertical line */}
            <div className="absolute left-[15px] md:left-[19px] top-0 bottom-0 w-[2px] bg-[#111111]/10" />

            {howWeWork.map((step, i) => (
              <TimelineStep key={i} step={step} index={i} isLast={i === howWeWork.length - 1} />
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
            Start an Application <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function TimelineStep({
  step,
  index,
  isLast,
}: {
  step: typeof howWeWork[number];
  index: number;
  isLast: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -20 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15, ease: "easeOut" }}
      className={`relative flex items-start gap-6 md:gap-8 ${!isLast ? "pb-12 md:pb-16" : "pb-0"}`}
    >
      {/* Timeline node */}
      <div className="relative z-10 shrink-0">
        <div className="w-[32px] md:w-[40px] h-[32px] md:h-[40px] rounded-full bg-[#FF4D00] flex items-center justify-center">
          <span className="text-[11px] md:text-[13px] font-mono font-bold text-white leading-none">
            {step.step}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="pt-1 md:pt-2">
        <h3 className="text-[22px] md:text-[28px] lg:text-[32px] font-display font-medium tracking-tight leading-[1.15] mb-4">
          {step.title}
        </h3>
        <p className="text-[15px] md:text-[17px] text-[#111111]/55 font-medium leading-[1.7] max-w-lg">
          {step.desc}
        </p>
      </div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   FAQ — Centered layout with horizontal category tabs
   ══════════════════════════════════════════════════════════════════════════ */
function FaqSection() {
  const [activeCategory, setActiveCategory] = useState("Timing");
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredFaqs = faqs.filter(f => f.category === activeCategory);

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
            Frequently Asked
          </div>
          <h2 className="text-[32px] md:text-[48px] lg:text-[56px] font-display font-medium tracking-tight leading-[1.05]">
            If this sounds like you, you likely have <span className="text-[#111111]/40">these questions</span>.
          </h2>
        </motion.div>

        {/* Desktop category tabs — horizontal, centered */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
          className="hidden md:flex justify-center gap-2 mb-16"
        >
          {categories.map(c => (
            <button
              key={c}
              suppressHydrationWarning
              onClick={() => { setActiveCategory(c); setOpenFaq(null); }}
              className={`px-6 py-3 text-[11px] font-mono font-bold tracking-[0.15em] uppercase transition-all border ${
                activeCategory === c
                  ? "bg-[#111111] text-white border-[#111111]"
                  : "bg-white text-[#111111]/40 border-[#111111]/10 hover:border-[#111111]/30 hover:text-[#111111]/70"
              }`}
            >
              {c}
            </button>
          ))}
        </motion.div>

        {/* Mobile category dropdown */}
        <div className="md:hidden relative mb-10">
          <button
            suppressHydrationWarning
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="w-full flex items-center justify-between border border-[#111111]/10 px-6 py-4 bg-white"
          >
            <span className="text-[12px] font-mono font-bold tracking-[0.15em] uppercase">
              {activeCategory}
            </span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${mobileMenuOpen ? "rotate-180" : ""}`}
            />
          </button>
          {mobileMenuOpen && (
            <div className="absolute top-full left-0 right-0 bg-white border border-[#111111]/10 border-t-0 shadow-lg z-50 flex flex-col">
              {categories.map(c => (
                <button
                  key={c}
                  suppressHydrationWarning
                  onClick={() => {
                    setActiveCategory(c);
                    setOpenFaq(null);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left px-6 py-4 text-[12px] font-mono font-bold tracking-[0.15em] uppercase border-b border-[#111111]/5 last:border-0 transition-colors ${
                    activeCategory === c
                      ? "bg-[#FAFAFA] text-[#FF4D00]"
                      : "text-[#111111]/50 hover:text-[#111111]/80"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* FAQ items — centered */}
        <div className="max-w-4xl mx-auto">
          {filteredFaqs.map((faq, index) => (
            <FaqItem
              key={index}
              faq={faq}
              index={index}
              isOpen={openFaq === index}
              onToggle={() => setOpenFaq(openFaq === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function FaqItem({
  faq,
  index,
  isOpen,
  onToggle,
}: {
  faq: { q: string; a: string };
  index: number;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 15 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.06, ease: "easeOut" }}
      className="border-b border-[#111111]/10"
    >
      <button
        suppressHydrationWarning
        onClick={onToggle}
        className="w-full py-6 md:py-8 flex items-start justify-between text-left group gap-6"
      >
        <span className="text-[18px] md:text-[22px] font-display font-medium tracking-tight leading-[1.3] group-hover:text-[#FF4D00] transition-colors">
          {faq.q}
        </span>
        <span
          className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all mt-0.5 ${
            isOpen
              ? "bg-[#FF4D00] text-white border-[#FF4D00]"
              : "border-[#111111]/10 group-hover:border-[#FF4D00] group-hover:text-[#FF4D00]"
          }`}
        >
          {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ease-in-out ${
          isOpen ? "max-h-[400px] opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <p className="pb-6 md:pb-8 text-[16px] md:text-[17px] text-[#111111]/55 font-medium leading-[1.7] max-w-2xl">
          {faq.a}
        </p>
      </div>
    </motion.div>
  );
}
