"use client";

import { useRef, useState, useEffect, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "@/artemis/router";
import {
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Building2,
  Rocket,
  Coins,
  MapPin,
} from "lucide-react";
import { ReviewSection } from "@/artemis/components/ReviewSection";
import { routeLegs } from "@/artemis/data/routes";

/* ── Data ── */

const heroImages = [
  {
    src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
    alt: "Laboratory",
  },
  {
    src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
    alt: "Tech workspace",
  },
  {
    src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
    alt: "Earth from space",
  },
  {
    src: "https://images.unsplash.com/photo-1565792323902-486ad4b6a110?auto=format&fit=crop&w=1200&q=80",
    alt: "Industrial infrastructure",
  },
];

const stats = [
  { value: "$14.5B+", label: "Target valuation growth of portfolio ventures" },
  { value: "264", label: "Days quicker to revenue milestone" },
  { value: "$4B", label: "Capital mobilization target" },
  { value: "190", label: "Hub locations across the Route" },
];

const pillars = [
  {
    id: "infrastructure",
    icon: Building2,
    heading: "Infrastructure",
    subtext:
      "M1 Core campuses, XEmbassy nodes, & distributed living labs",
    description:
      "We build and operate the physical and digital infrastructure that ventures need to move from prototype to production. M1 Core campuses provide 50,000+ sq ft of lab, maker, and co-working space in prime hub cities. XEmbassy nodes — compact 5,000 sq ft drop-in studios — extend reach into secondary markets. Distributed living labs connect field testing sites across the Route, giving ventures access to real-world validation environments from day one.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1565792323902-486ad4b6a110?auto=format&fit=crop&w=1200&q=80",
        alt: "Factory infrastructure",
      },
      {
        src: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80",
        alt: "Research laboratory",
      },
    ],
    link: "/platform",
  },
  {
    id: "projects",
    icon: Rocket,
    heading: "Projects",
    subtext:
      "Startup commercialization programs with industry & government partners",
    description:
      "We run structured commercialization programs that take ventures from idea to revenue. Each program is co-designed with industry and government partners who provide market access, pilot opportunities, and first-customer contracts. The Quest Fellowship — our flagship semester-long program run in collaboration with DDQIC at Queen's University — uses MIT's Disciplined Entrepreneurship framework to guide founders through 24 steps of validated learning. Programs run on the Route, connecting cohorts across hub cities for shared deal flow and peer support.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?auto=format&fit=crop&w=1200&q=80",
        alt: "Collaborative workspace",
      },
      {
        src: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80",
        alt: "Modern office space",
      },
    ],
    link: "/programs",
  },
  {
    id: "capital",
    icon: Coins,
    heading: "Capital",
    subtext: "Aligned network of venture & non-dilutive capital",
    description:
      "We mobilize capital that matches the realities of building in the Global South. Our network includes venture funds, sovereign wealth allocators, development finance institutions, and non-dilutive grant programs. Solidarity pricing ensures that founders in early-stage markets access the same quality of support at a fraction of Silicon Valley costs. We also operate a non-dilutive capital desk that matches ventures with grants, prizes, and government incentives across 39+ countries on the Route.",
    images: [
      {
        src: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80",
        alt: "Financial analytics",
      },
      {
        src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80",
        alt: "Global network",
      },
    ],
    link: "/capital",
  },
];

/* ── Map Location Data — Calibrated x/y positions against the Newlab map image ── */

type LabelPos = "left" | "right";

interface MapLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  labelPos: LabelPos;
  legId: string;
  legNumber: number;
  legColor: string;
  description: string;
  countries: string[];
}

const MAP_LOCATIONS: MapLocation[] = [
  // Leg 1 — Gulf of Guinea Arc
  { id: "lagos", name: "LAGOS", x: 48.3, y: 55.7, labelPos: "right", legId: "gulf-of-guinea", legNumber: 1, legColor: "#FF4D00", description: "Africa's commercial nerve center — 20M people, limitless velocity", countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Cameroon"] },
  { id: "accra", name: "ACCRA", x: 47.3, y: 56.3, labelPos: "right", legId: "gulf-of-guinea", legNumber: 1, legColor: "#FF4D00", description: "Stable gateway for West African fintech and creative industries", countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Cameroon"] },
  { id: "abidjan", name: "ABIDJAN", x: 46.3, y: 56.5, labelPos: "left", legId: "gulf-of-guinea", legNumber: 1, legColor: "#FF4D00", description: "Francophone hub — financial services and cocoa logistics", countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Cameroon"] },
  { id: "dakar", name: "DAKAR", x: 42.7, y: 50.5, labelPos: "left", legId: "gulf-of-guinea", legNumber: 1, legColor: "#FF4D00", description: "Westernmost point — maritime gateway and digital arts capital", countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Cameroon"] },
  { id: "douala", name: "DOUALA", x: 50.0, y: 57.3, labelPos: "right", legId: "gulf-of-guinea", legNumber: 1, legColor: "#FF4D00", description: "Central African port entry — bilingual trade corridor", countries: ["Nigeria", "Ghana", "Côte d'Ivoire", "Senegal", "Cameroon"] },
  // Leg 2 — Sahel Band
  { id: "bamako", name: "BAMAKO", x: 45.2, y: 51.8, labelPos: "left", legId: "sahel-band", legNumber: 2, legColor: "#E85D26", description: "Sahel's administrative anchor — music and gold", countries: ["Mali", "Burkina Faso", "Niger", "Chad", "Sudan"] },
  { id: "ouagadougou", name: "OUAGADOUGOU", x: 47.0, y: 52.0, labelPos: "right", legId: "sahel-band", legNumber: 2, legColor: "#E85D26", description: "Burkinabé cultural capital — artisan commerce and resistance", countries: ["Mali", "Burkina Faso", "Niger", "Chad", "Sudan"] },
  { id: "niamey", name: "NIAMEY", x: 48.0, y: 51.3, labelPos: "right", legId: "sahel-band", legNumber: 2, legColor: "#E85D26", description: "Niger River gateway — uranium and pastoral trade", countries: ["Mali", "Burkina Faso", "Niger", "Chad", "Sudan"] },
  { id: "ndjamena", name: "N'DJAMENA", x: 51.4, y: 52.2, labelPos: "right", legId: "sahel-band", legNumber: 2, legColor: "#E85D26", description: "Chad's crossroads — humanitarian logistics hub", countries: ["Mali", "Burkina Faso", "Niger", "Chad", "Sudan"] },
  { id: "timbuktu", name: "TIMBUKTU", x: 46.6, y: 49.2, labelPos: "left", legId: "sahel-band", legNumber: 2, legColor: "#E85D26", description: "The legendary city of knowledge — manuscripts and memory", countries: ["Mali", "Burkina Faso", "Niger", "Chad", "Sudan"] },
  // Leg 3 — East African Corridor
  { id: "nairobi", name: "NAIROBI", x: 57.3, y: 60.7, labelPos: "right", legId: "east-african", legNumber: 3, legColor: "#CC6B33", description: "East Africa's tech capital — M-Pesa, iHub, Silicon Savannah", countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Eastern DRC"] },
  { id: "kigali", name: "KIGALI", x: 55.5, y: 61.0, labelPos: "left", legId: "east-african", legNumber: 3, legColor: "#CC6B33", description: "The clean protocol — governance innovation and ease-of-doing-business", countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Eastern DRC"] },
  { id: "dar-es-salaam", name: "DAR ES SALAAM", x: 58.0, y: 64.2, labelPos: "right", legId: "east-african", legNumber: 3, legColor: "#CC6B33", description: "Indian Ocean port — freight gateway to the interior", countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Eastern DRC"] },
  { id: "kampala", name: "KAMPALA", x: 56.2, y: 59.6, labelPos: "left", legId: "east-african", legNumber: 3, legColor: "#CC6B33", description: "Lake Victoria hub — mobile money and agricultural trade", countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Eastern DRC"] },
  { id: "mombasa", name: "MOMBASA", x: 58.1, y: 62.4, labelPos: "right", legId: "east-african", legNumber: 3, legColor: "#CC6B33", description: "Ancient port city — the Northern Corridor's maritime terminus", countries: ["Kenya", "Tanzania", "Uganda", "Rwanda", "Burundi", "Eastern DRC"] },
  // Leg 4 — Central African Heartland
  { id: "kinshasa", name: "KINSHASA", x: 51.5, y: 62.6, labelPos: "left", legId: "central-african", legNumber: 4, legColor: "#B37840", description: "17 million people — the largest francophone city on Earth", countries: ["DRC", "Cameroon", "Gabon", "Congo", "CAR"] },
  { id: "lubumbashi", name: "LUBUMBASHI", x: 54.8, y: 67.3, labelPos: "right", legId: "central-african", legNumber: 4, legColor: "#B37840", description: "Copperbelt capital — mineral processing and export", countries: ["DRC", "Cameroon", "Gabon", "Congo", "CAR"] },
  { id: "douala-cam", name: "DOUALA", x: 50.0, y: 57.3, labelPos: "left", legId: "central-african", legNumber: 4, legColor: "#B37840", description: "Atlantic port — the River Stack's maritime gateway", countries: ["DRC", "Cameroon", "Gabon", "Congo", "CAR"] },
  { id: "brazzaville", name: "BRAZZAVILLE", x: 51.6, y: 62.6, labelPos: "right", legId: "central-african", legNumber: 4, legColor: "#B37840", description: "Pool Malebo — twin city to Kinshasa across the river", countries: ["DRC", "Cameroon", "Gabon", "Congo", "CAR"] },
  { id: "yaounde", name: "YAOUNDÉ", x: 50.5, y: 57.4, labelPos: "right", legId: "central-african", legNumber: 4, legColor: "#B37840", description: "Cameroon's administrative capital — bilingual bridge", countries: ["DRC", "Cameroon", "Gabon", "Congo", "CAR"] },
  // Leg 5 — Southern Arc
  { id: "harare", name: "HARARE", x: 55.7, y: 71.1, labelPos: "right", legId: "southern-arc", legNumber: 5, legColor: "#99854D", description: "Zimbabwe's capital — agricultural trade and tech emergence", countries: ["Zimbabwe", "Zambia", "Angola", "Lesotho", "Eswatini", "Malawi"] },
  { id: "lusaka", name: "LUSAKA", x: 55.0, y: 69.6, labelPos: "left", legId: "southern-arc", legNumber: 5, legColor: "#99854D", description: "Zambia's commercial center — Copperbelt logistics hub", countries: ["Zimbabwe", "Zambia", "Angola", "Lesotho", "Eswatini", "Malawi"] },
  { id: "luanda", name: "LUANDA", x: 50.9, y: 65.4, labelPos: "left", legId: "southern-arc", legNumber: 5, legColor: "#99854D", description: "Angola's oil capital — Portuguese-speaking gateway", countries: ["Zimbabwe", "Zambia", "Angola", "Lesotho", "Eswatini", "Malawi"] },
  { id: "livingstone", name: "LIVINGSTONE", x: 54.4, y: 71.1, labelPos: "left", legId: "southern-arc", legNumber: 5, legColor: "#99854D", description: "Victoria Falls — tourism and energy infrastructure", countries: ["Zimbabwe", "Zambia", "Angola", "Lesotho", "Eswatini", "Malawi"] },
  { id: "bulawayo", name: "BULAWAYO", x: 55.1, y: 72.7, labelPos: "right", legId: "southern-arc", legNumber: 5, legColor: "#99854D", description: "Zimbabwe's second city — rail heritage and industrial base", countries: ["Zimbabwe", "Zambia", "Angola", "Lesotho", "Eswatini", "Malawi"] },
  // Leg 6 — North Africa & Global Gateways
  { id: "cairo", name: "CAIRO", x: 55.8, y: 40.8, labelPos: "right", legId: "north-africa-global", legNumber: 6, legColor: "#FF6B2B", description: "20 million people — Africa's largest city and energy corridor", countries: ["Egypt", "Morocco", "Algeria", "Tunisia", "+ 19 global jurisdictions"] },
  { id: "casablanca", name: "CASABLANCA", x: 45.3, y: 38.5, labelPos: "left", legId: "north-africa-global", legNumber: 6, legColor: "#FF6B2B", description: "Morocco's economic engine — maritime and financial gateway", countries: ["Egypt", "Morocco", "Algeria", "Tunisia", "+ 19 global jurisdictions"] },
  { id: "tunis", name: "TUNIS", x: 50.1, y: 36.5, labelPos: "right", legId: "north-africa-global", legNumber: 6, legColor: "#FF6B2B", description: "Carthage's heir — Mediterranean trade and digital governance", countries: ["Egypt", "Morocco", "Algeria", "Tunisia", "+ 19 global jurisdictions"] },
  { id: "dubai", name: "DUBAI", x: 62.3, y: 43.9, labelPos: "right", legId: "north-africa-global", legNumber: 6, legColor: "#FF6B2B", description: "Global capital hub — diaspora investment and logistics", countries: ["Egypt", "Morocco", "Algeria", "Tunisia", "+ 19 global jurisdictions"] },
  { id: "london", name: "LONDON", x: 47.4, y: 27.2, labelPos: "right", legId: "north-africa-global", legNumber: 6, legColor: "#FF6B2B", description: "Financial gateway — capital markets and regulatory bridge", countries: ["Egypt", "Morocco", "Algeria", "Tunisia", "+ 19 global jurisdictions"] },
];

const routeRegions = [
  {
    name: "Gulf of Guinea Arc",
    description: "Lagos, Accra, Abidjan, Dakar — the commercial backbone of West Africa",
  },
  {
    name: "East Africa Corridor",
    description:
      "Nairobi, Kampala, Kigali, Addis Ababa — innovation hubs of East Africa",
  },
  {
    name: "Southern Africa Arc",
    description:
      "Cape Town, Johannesburg, Harare, Maputo — mining, manufacturing, and finance",
  },
  {
    name: "Mediterranean Bridge",
    description: "Cairo, Tunis, Casablanca — Mediterranean gateway to the continent",
  },
  {
    name: "Sahel Band",
    description: "Bamako, Ouagadougou, Niamey, N'Djamena — climate adaptation frontier",
  },
  {
    name: "Central African Heartland",
    description:
      "Kinshasa, Brazzaville, Douala — mineral-rich, infrastructure-poor corridor",
  },
];

/* ══════════════════════════════════════════════════════════════════════════
   HOME
   ══════════════════════════════════════════════════════════════════════════ */
export function Home() {
  return (
    <div className="bg-white text-[#111111]">
      <Hero />
      <ImageCards />
      <IntroSection />
      <NumbersSection />
      <ThreePillarsSection />
      <LocationsSection />
      <ReviewSection title="Field notes on critical technology, venture infrastructure, and the routes that connect them" />
      <NewsletterSection />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HERO — Contained image with heading below (NEWLAB style)
   ══════════════════════════════════════════════════════════════════════════ */
function Hero() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full px-6 md:px-12 lg:px-20 pt-4 md:pt-6">
      {/* Contained image — not full-bleed */}
      <div className="relative w-full max-w-[1400px] mx-auto h-[50vh] sm:h-[55vh] md:h-[65vh] lg:h-[75vh] overflow-hidden">
        {heroImages.map((img, i) => (
          <motion.div
            key={i}
            initial={false}
            animate={{
              opacity: i === currentImage ? 1 : 0,
              scale: i === currentImage ? 1 : 1.03,
            }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={img.src}
              alt={img.alt}
              className="w-full h-full object-cover"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </motion.div>
        ))}
        {/* Gradient overlay from bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />

        {/* Image indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
          {heroImages.map((_, i) => (
            <button
              key={i}
              suppressHydrationWarning
              onClick={() => setCurrentImage(i)}
              className={`h-[2px] transition-all duration-500 ${
                i === currentImage ? "bg-[#FF4D00] w-10" : "bg-black/30 w-6"
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Large centered heading below the image (NEWLAB style) */}
      <div className="w-full max-w-[1400px] mx-auto pt-8 md:pt-12 pb-12 md:pb-20">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="text-[28px] sm:text-[44px] md:text-[64px] lg:text-[86px] xl:text-[104px] leading-[0.9] font-display font-medium tracking-[-0.03em] text-center uppercase"
        >
          Venture platform
          <br />
          for critical
          <br />
          technology
        </motion.h1>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   IMAGE CARDS — 4 side-by-side images (hidden on mobile)
   ══════════════════════════════════════════════════════════════════════════ */
function ImageCards() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section ref={ref} className="px-6 md:px-12 lg:px-20 border-t border-[#111111]/10">
      <div className="w-full max-w-[1400px] mx-auto py-0">
        {/* Desktop: 4 images in a row */}
        <div className="hidden md:grid md:grid-cols-4 gap-0">
          {heroImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12, ease: "easeOut" }}
              className="aspect-[3/4] overflow-hidden group"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   INTRO SECTION — Centered text
   ══════════════════════════════════════════════════════════════════════════ */
function IntroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto text-center"
        >
          <p className="text-[20px] sm:text-[24px] md:text-[28px] leading-[1.5] font-medium text-[#111111]/80 text-balance">
            Ventures are building the critical technologies that will define our
            future — but across the Global South, 90% never make it past the
            starting line.{" "}
            <span className="text-[#111111]">
              xCelero unblocks commercialization through infrastructure,
              projects, and capital in the geographies that need it most
            </span>{" "}
            — so the right ideas don&apos;t just survive, they scale.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   NUMBERS SECTION — 4 big stat cards with motion
   ══════════════════════════════════════════════════════════════════════════ */
function NumbersSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10 bg-[#FAFAFA]"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16 md:mb-24"
        >
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#FF4D00]">
            By the numbers
          </span>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-0">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.7,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`border-t border-[#111111]/10 pt-8 pb-8 ${
                i > 0 ? "lg:border-l lg:pl-8" : ""
              } ${i % 2 === 1 ? "pl-6 sm:pl-8" : ""}`}
            >
              <div className="text-[48px] sm:text-[56px] md:text-[72px] lg:text-[88px] font-display font-medium tracking-[-0.03em] leading-[1] mb-4">
                {stat.value}
              </div>
              <div className="text-[13px] md:text-[15px] leading-[1.5] text-[#111111]/50 font-medium max-w-[200px]">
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
   THREE PILLARS SECTION — Each pillar: heading + subtext left, 2 images right
   ══════════════════════════════════════════════════════════════════════════ */
function ThreePillarsSection() {
  return (
    <section className="border-t border-[#111111]/10">
      {pillars.map((pillar, idx) => (
        <PillarBlock key={pillar.id} pillar={pillar} index={idx} />
      ))}
    </section>
  );
}

function PillarBlock({
  pillar,
  index,
}: {
  pillar: (typeof pillars)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const Icon = pillar.icon;

  return (
    <div
      ref={ref}
      className={`py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10`}
    >
      <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: heading + subtext + description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:col-span-5"
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-full border border-[#111111]/10 flex items-center justify-center">
              <Icon className="w-4 h-4 text-[#FF4D00]" strokeWidth={1.5} />
            </div>
            <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#111111]/40">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h2 className="text-[36px] sm:text-[48px] md:text-[64px] lg:text-[80px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-4">
            {pillar.heading}
          </h2>

          <p className="text-[16px] md:text-[18px] leading-[1.6] text-[#111111]/80 font-medium max-w-md mb-4">
            {pillar.subtext}
          </p>

          <p className="text-[14px] md:text-[15px] leading-[1.7] text-[#111111]/50 font-medium max-w-md mb-8">
            {pillar.description}
          </p>

          <Link
            to={pillar.link}
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF4D00] hover:text-[#111111] transition-colors group"
          >
            Explore {pillar.heading}
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>

        {/* Right: 2 image cards side by side */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="lg:col-span-7 grid grid-cols-2 gap-4"
        >
          {pillar.images.map((img, i) => (
            <div
              key={i}
              className="aspect-[3/4] overflow-hidden group"
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   LOCATIONS SECTION — Blueprint map with city labels and leg filter
   ══════════════════════════════════════════════════════════════════════════ */
function LocationsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const [activeLeg, setActiveLeg] = useState<string | null>(null);

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10 bg-white"
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Header — centered, NEWLAB style */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="text-center mb-16 md:mb-24"
        >
          <h2 className="text-[36px] sm:text-[56px] md:text-[80px] lg:text-[110px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-4 uppercase">
            The Route
          </h2>
          <p className="text-[14px] md:text-[16px] text-[#111111]/40 font-medium tracking-[0.1em] uppercase max-w-2xl mx-auto">
            Global hubs in geographies prioritizing reindustrialization
          </p>
        </motion.div>

        {/* Route Map Preview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="relative w-full mb-16 md:mb-24"
        >
          <RouteMapPreview activeLeg={activeLeg} setActiveLeg={setActiveLeg} />
        </motion.div>

        {/* Explore the Full Route link */}
        <div className="text-center mb-16 md:mb-24">
          <Link
            to="/routes"
            className="inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[0.12em] text-[#FF4D00] hover:text-[#111111] transition-colors group"
          >
            Explore the Full Route
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Accordion list of route regions */}
        <div className="max-w-4xl mx-auto">
          {routeRegions.map((region, i) => (
            <LocationAccordion key={i} region={region} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Route Map Preview — Blueprint-style: static world map image + positioned pin markers ── */
function RouteMapPreview({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const isAnyActive = activeLeg !== null;

  const visibleLocations = useMemo(
    () => (isAnyActive ? MAP_LOCATIONS.filter((l) => l.legId === activeLeg) : MAP_LOCATIONS),
    [isAnyActive, activeLeg]
  );

  return (
    <div className="w-full relative">
      {/* Leg filter buttons */}
      <div className="mb-6 flex flex-wrap gap-2">
        <button
          onClick={() => setActiveLeg(null)}
          className={`px-3 py-1.5 text-[11px] font-mono font-bold tracking-widest uppercase border transition-colors ${
            activeLeg === null
              ? "bg-[#111111] text-white border-[#111111]"
              : "bg-white text-[#111111]/50 border-[#111111]/15 hover:border-[#111111]/30"
          }`}
        >
          All Legs
        </button>
        {routeLegs.map((leg) => (
          <button
            key={leg.id}
            onClick={() => setActiveLeg(activeLeg === leg.id ? null : leg.id)}
            className={`px-3 py-1.5 text-[11px] font-mono font-bold tracking-widest uppercase border transition-colors ${
              activeLeg === leg.id
                ? "text-white border-transparent"
                : "bg-white text-[#111111]/50 border-[#111111]/15 hover:border-[#111111]/30"
            }`}
            style={activeLeg === leg.id ? { backgroundColor: leg.color, borderColor: leg.color } : {}}
          >
            {leg.legNumber}. {leg.name.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Map container */}
      <div className="relative w-full overflow-hidden bg-white">
        {/* World map image — Newlab topographic map */}
        <img
          alt="World Map showing xCelero Routes"
          className="w-full h-auto pointer-events-none select-none opacity-80"
          src="/routes/newlab-map.avif"
        />

        {/* Pin markers with always-visible labels */}
        {visibleLocations.map((loc, index) => (
          <div
            key={loc.id}
            className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-10"
            style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          >
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 350, damping: 25, delay: index * 0.05 }}
              className="relative flex items-center justify-center"
            >
              {/* Colored marker dot */}
              <div
                className="relative w-3.5 h-3.5 md:w-4 md:h-4 rounded-full shrink-0"
                style={{ backgroundColor: loc.legColor }}
              />

              {/* Always-visible label */}
              <div
                className={`absolute bg-[#111111] text-white font-mono text-[8px] md:text-[10px] font-bold tracking-[0.15em] px-2 py-1 md:px-3 md:py-1.5 whitespace-nowrap top-1/2 -translate-y-1/2 pointer-events-none shadow-sm ${
                  loc.labelPos === "left" ? "right-full mr-2 md:mr-3" : "left-full ml-2 md:ml-3"
                }`}
              >
                {loc.name}
              </div>
            </motion.div>
          </div>
        ))}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] font-mono text-[#111111]/40">
        {routeLegs.map((leg) => (
          <button
            key={leg.id}
            onClick={() => setActiveLeg(activeLeg === leg.id ? null : leg.id)}
            className="flex items-center gap-2 hover:text-[#111111]/70 transition-colors"
          >
            <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: leg.color }} />
            <span>
              Leg {leg.legNumber}: {leg.name}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Location Accordion ── */
function LocationAccordion({
  region,
  index,
}: {
  region: (typeof routeRegions)[number];
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="border-t border-[#111111]/10"
    >
      <button
        suppressHydrationWarning
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 md:py-6 text-left group"
      >
        <div className="flex items-center gap-4">
          <MapPin className="w-4 h-4 text-[#FF4D00]/60 group-hover:text-[#FF4D00] transition-colors" />
          <span className="text-[18px] md:text-[22px] font-display font-medium tracking-tight">
            {region.name}
          </span>
        </div>
        <div className="text-[#111111]/30 group-hover:text-[#111111]/60 transition-colors">
          {isOpen ? (
            <ChevronUp className="w-5 h-5" />
          ) : (
            <ChevronDown className="w-5 h-5" />
          )}
        </div>
      </button>
      <motion.div
        initial={false}
        animate={{
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 md:pb-6 pl-8 text-[15px] md:text-[17px] text-[#111111]/50 font-medium leading-[1.6]">
          {region.description}
        </p>
      </motion.div>
    </motion.div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   NEWSLETTER SECTION — Two-column: heading + form
   ══════════════════════════════════════════════════════════════════════════ */
function NewsletterSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="border-t border-[#111111]/10"
    >
      <div className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-white">
        <div className="w-full max-w-[1400px] mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left: Heading */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-[28px] sm:text-[40px] md:text-[56px] font-display font-medium tracking-[-0.03em] leading-[0.95] uppercase mb-6">
              Subscribe to the
              <br />
              xCelero Letter
            </h2>
            <p className="text-[15px] md:text-[17px] text-[#111111]/50 font-medium leading-[1.6] max-w-md">
              Quarterly dispatches on critical technology commercialization,
              Route Deal insights, and venture infrastructure across the Global South.
            </p>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="flex flex-col justify-center"
          >
            <form
              onSubmit={(e) => {
                e.preventDefault();
              }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-[10px] font-mono tracking-[0.15em] uppercase text-[#111111]/40 mb-2">
                    First Name *
                  </label>
                  <input
                    suppressHydrationWarning
                    type="text"
                    required
                    className="w-full border-b border-[#111111]/20 bg-transparent py-3 text-[15px] font-medium focus:border-[#FF4D00] focus:outline-none transition-colors placeholder:text-[#111111]/20"
                    placeholder="First name"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono tracking-[0.15em] uppercase text-[#111111]/40 mb-2">
                    Last Name *
                  </label>
                  <input
                    suppressHydrationWarning
                    type="text"
                    required
                    className="w-full border-b border-[#111111]/20 bg-transparent py-3 text-[15px] font-medium focus:border-[#FF4D00] focus:outline-none transition-colors placeholder:text-[#111111]/20"
                    placeholder="Last name"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-mono tracking-[0.15em] uppercase text-[#111111]/40 mb-2">
                  Email *
                </label>
                <input
                  suppressHydrationWarning
                  type="email"
                  required
                  className="w-full border-b border-[#111111]/20 bg-transparent py-3 text-[15px] font-medium focus:border-[#FF4D00] focus:outline-none transition-colors placeholder:text-[#111111]/20"
                  placeholder="you@email.com"
                />
              </div>
              <p className="text-[11px] text-[#111111]/30 leading-[1.5]">
                By subscribing you agree to our{" "}
                <span className="text-[#2563EB] underline cursor-pointer">Privacy Policy</span>.
                We respect your data. Unsubscribe anytime.
              </p>
              <button
                suppressHydrationWarning
                type="submit"
                className="inline-flex items-center gap-3 px-10 py-4 bg-[#111111] text-white text-[12px] uppercase tracking-[0.12em] font-bold hover:bg-[#FF4D00] transition-colors duration-300"
              >
                Submit
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
