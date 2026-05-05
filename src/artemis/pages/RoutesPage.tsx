"use client";

import { useRef, useState, useCallback, useMemo } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  MapPin,
  Package,
  Banknote,
  Database,
  Users,
  Clock,
  Sun,
  Compass,
  Flame,
  Anchor,
} from "lucide-react";
import { Link } from "@/artemis/router";
import { routeLegs, annualSchedule, routeMetrics } from "@/artemis/data/routes";
import type { RouteLeg, KeyCity } from "@/artemis/data/routes";

/* ══════════════════════════════════════════════════════════════════════════
   PROJECTION UTILS
   ══════════════════════════════════════════════════════════════════════════ */

const MAP_BOUNDS = { latMin: -35, latMax: 37, lngMin: -17, lngMax: 52 };
const SVG_W = 700;
const SVG_H = 720;

function project(lat: number, lng: number) {
  const x = ((lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin)) * SVG_W;
  const y = ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * SVG_H;
  return { x, y };
}

/* ══════════════════════════════════════════════════════════════════════════
   AFRICA SVG OUTLINE — Simplified but recognizable
   ══════════════════════════════════════════════════════════════════════════ */

function AfricaOutline({ className }: { className?: string }) {
  return (
    <path
      className={className}
      d={`
        M 310,25
        L 340,30 370,45 390,55 400,70 405,90
        L 410,110 420,130 430,140 445,135 460,130 475,135
        L 490,150 495,165 500,180 510,195 515,210 510,225
        L 505,240 498,260 490,280 478,300 468,320 460,340
        L 455,360 450,380 448,400 450,420 455,440 458,460
        L 456,480 450,500 445,520 440,540 435,560 430,580
        L 428,600 430,620 435,640 440,660 445,670 440,680
        L 430,690 415,700 400,705 385,700 370,695 360,690
        L 350,680 340,660 335,640 330,620 325,600 322,580
        L 320,560 315,540 310,520 300,500 290,480 280,460
        L 270,440 258,420 248,400 240,380 235,360 232,340
        L 230,320 228,300 225,280 220,260 210,240 200,225
        L 188,210 175,195 165,180 155,165 148,150 142,135
        L 138,120 135,105 132,90 130,75 128,60 130,48
        L 138,40 150,35 170,32 200,28 240,26 280,25
        Z
      `}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   MADAGASCAR OUTLINE
   ══════════════════════════════════════════════════════════════════════════ */

function MadagascarOutline({ className }: { className?: string }) {
  return (
    <path
      className={className}
      d={`
        M 530,390
        L 535,400 538,420 536,440 532,460 528,480 525,500
        L 520,520 515,540 510,555 505,565 500,570
        L 495,565 492,555 490,540 492,520 495,500
        L 498,480 500,460 505,440 510,420 515,405 520,395
        Z
      `}
    />
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   ROUTE ARCS — Curved paths between cities for each leg
   ══════════════════════════════════════════════════════════════════════════ */

function buildRoutePath(cities: KeyCity[]): string {
  if (cities.length < 2) return "";
  const pts = cities.map((c) => project(c.lat, c.lng));
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) {
    const prev = pts[i - 1];
    const curr = pts[i];
    const cx = (prev.x + curr.x) / 2;
    const cy = Math.min(prev.y, curr.y) - 25;
    d += ` Q ${cx},${cy} ${curr.x},${curr.y}`;
  }
  return d;
}

/* ══════════════════════════════════════════════════════════════════════════
   ROUTES PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function RoutesPage() {
  const [activeLeg, setActiveLeg] = useState<string | null>(null);

  return (
    <div className="bg-[#FAFAFA] text-[#111111]">
      <HeroSection />
      <PreambleSection />
      <MapAndLegsSection activeLeg={activeLeg} setActiveLeg={setActiveLeg} />
      <JourneySection />
      <InvitationSection />
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   HERO SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="relative bg-[#111111] text-white pt-24 pb-24 md:pt-32 md:pb-32 px-6 md:px-12 lg:px-20 overflow-hidden">
      {/* Subtle orange glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF4D00] opacity-[0.06] rounded-full blur-[150px]" />
      </div>

      <div ref={ref} className="w-full max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="w-3 h-3 bg-[#FF4D00] mb-10" />
          <h1 className="text-[64px] sm:text-[80px] md:text-[100px] lg:text-[130px] leading-[0.85] font-display font-medium tracking-tight mb-8 uppercase">
            The<br />Routes.
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-white/40 font-medium max-w-2xl mb-16">
            The Circulatory System of the World.
          </p>

          <div className="flex flex-wrap gap-4">
            {[
              { value: `${routeMetrics.legs}`, label: "Legs" },
              { value: `${routeMetrics.hubs}`, label: "Hubs" },
              { value: `${routeMetrics.countries}`, label: "Countries" },
            ].map((m) => (
              <div
                key={m.label}
                className="px-6 py-3 border border-white/20 text-center"
              >
                <div className="text-2xl md:text-3xl font-display font-medium text-[#FF4D00]">
                  {m.value}
                </div>
                <div className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-white/40 mt-1">
                  {m.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   PREAMBLE SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function PreambleSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10"
    >
      <div className="w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-8 block">
            The Preamble
          </span>

          <h2 className="text-[32px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.95] mb-12">
            The map of the world is a{" "}
            <em className="font-serif italic font-normal text-[#FF4D00]">lie</em>.
          </h2>

          <div className="space-y-8 text-lg md:text-xl leading-[1.8] text-[#111111]/60 font-medium">
            <p>
              It&apos;s a diagram of political cages. Lines drawn by men who never
              walked the terrain. The real world doesn&apos;t operate in countries.{" "}
              <span className="text-[#111111] font-semibold">
                It operates in Routes.
              </span>
            </p>
            <p>
              The Hanseatic League understood this in 1356. They didn&apos;t build a
              nation — they built a network of 190 cities connected by shared
              protocols for trade, law, and mutual defense. The League lasted 300
              years and made its member cities the wealthiest in Europe. Not
              through conquest, but through{" "}
              <em className="font-serif italic">flow</em>.
            </p>
            <p>
              The Routes are the Hanseatic League, rebuilt for the 21st century.
              Six legs. 190+ hubs. 63 countries. One circulatory system for the
              movement of goods, capital, data, and people across the geographies
              that will define the next century.
            </p>
          </div>

          <div className="mt-16 pt-16 border-t border-[#111111]/10">
            <p className="text-[22px] sm:text-[28px] md:text-[32px] font-display font-medium tracking-[-0.02em] leading-[1.2] text-[#111111]">
              You can&apos;t change the world if you haven&apos;t seen it.{" "}
              <span className="text-[#FF4D00]">{routeMetrics.countries} countries.</span>{" "}
              <span className="text-[#FF4D00]">{routeMetrics.hubs} hubs.</span>{" "}
              One journey.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   MAP + LEG DETAILS SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function MapAndLegsSection({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  return (
    <section className="relative">
      {/* Section label */}
      <div className="py-12 md:py-16 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10">
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00]">
          The Six Legs
        </span>
      </div>

      {/* Desktop: sticky map + scrolling legs */}
      <div className="hidden lg:block">
        <div className="grid lg:grid-cols-12">
          {/* Sticky Map */}
          <div className="lg:col-span-5 sticky top-[80px] h-[calc(100vh-80px)] bg-[#111111] flex items-center justify-center p-8">
            <InteractiveMap
              activeLeg={activeLeg}
              setActiveLeg={setActiveLeg}
            />
          </div>

          {/* Scrolling Leg Details */}
          <div className="lg:col-span-7">
            {routeLegs.map((leg) => (
              <LegDetailSection
                key={leg.id}
                leg={leg}
                isActive={activeLeg === leg.id}
                onSetActive={() => setActiveLeg(leg.id)}
                onClearActive={() => setActiveLeg(null)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: compact map + full-width legs */}
      <div className="lg:hidden">
        <div className="bg-[#111111] p-6">
          <MobileLegSelector
            activeLeg={activeLeg}
            setActiveLeg={setActiveLeg}
          />
        </div>
        {routeLegs.map((leg) => (
          <LegDetailSection
            key={leg.id}
            leg={leg}
            isActive={activeLeg === leg.id}
            onSetActive={() => setActiveLeg(leg.id)}
            onClearActive={() => setActiveLeg(null)}
          />
        ))}
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   INTERACTIVE SVG MAP (Desktop)
   ══════════════════════════════════════════════════════════════════════════ */
function InteractiveMap({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  return (
    <div className="w-full h-full flex items-center justify-center">
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        className="w-full h-auto max-h-[calc(100vh-160px)]"
        style={{ filter: "drop-shadow(0 0 60px rgba(255,77,0,0.08))" }}
      >
        {/* Africa outline */}
        <AfricaOutline className="fill-white/[0.03] stroke-white/[0.08] stroke-[1.5]" />
        <MadagascarOutline className="fill-white/[0.03] stroke-white/[0.08] stroke-[1.5]" />

        {/* Route arcs */}
        {routeLegs.map((leg) => {
          const pathD = buildRoutePath(leg.keyCities);
          const isActive = activeLeg === leg.id;
          const isAnyActive = activeLeg !== null;
          return (
            <g key={leg.id}>
              <path
                d={pathD}
                fill="none"
                stroke={leg.color}
                strokeWidth={isActive ? 3 : 1.5}
                opacity={isAnyActive ? (isActive ? 0.9 : 0.15) : 0.5}
                strokeDasharray={isActive ? "none" : "6 4"}
                className="transition-all duration-500 cursor-pointer"
                onClick={() => setActiveLeg(isActive ? null : leg.id)}
              />
              {/* Active leg glow */}
              {isActive && (
                <path
                  d={pathD}
                  fill="none"
                  stroke={leg.color}
                  strokeWidth={8}
                  opacity={0.15}
                  className="transition-all duration-500"
                />
              )}
            </g>
          );
        })}

        {/* City dots */}
        {routeLegs.map((leg) => {
          const isActive = activeLeg === leg.id;
          const isAnyActive = activeLeg !== null;
          return leg.keyCities.map((city) => {
            const { x, y } = project(city.lat, city.lng);
            const isHovered = hoveredCity === city.name;
            const visible = !isAnyActive || isActive;
            return (
              <g key={`${leg.id}-${city.name}`}>
                {/* Glow */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 12 : isActive ? 8 : 5}
                  fill={leg.color}
                  opacity={visible ? (isHovered ? 0.3 : isActive ? 0.2 : 0.1) : 0.03}
                  className="transition-all duration-300"
                />
                {/* Dot */}
                <circle
                  cx={x}
                  cy={y}
                  r={isHovered ? 4 : isActive ? 3 : 2}
                  fill={leg.color}
                  opacity={visible ? (isActive ? 1 : 0.6) : 0.1}
                  className="transition-all duration-300 cursor-pointer"
                  onMouseEnter={() => setHoveredCity(city.name)}
                  onMouseLeave={() => setHoveredCity(null)}
                  onClick={() => setActiveLeg(isActive ? null : leg.id)}
                />
                {/* Label */}
                {(isHovered || isActive) && visible && (
                  <text
                    x={x + 8}
                    y={y + 4}
                    fill="white"
                    fontSize="10"
                    fontFamily="monospace"
                    fontWeight="bold"
                    opacity={isHovered ? 1 : 0.6}
                    className="transition-all duration-300 pointer-events-none"
                  >
                    {city.name}
                  </text>
                )}
              </g>
            );
          });
        })}

        {/* Leg numbers */}
        {routeLegs.map((leg) => {
          const firstCity = leg.keyCities[0];
          if (!firstCity) return null;
          const { x, y } = project(firstCity.lat, firstCity.lng);
          const isActive = activeLeg === leg.id;
          const isAnyActive = activeLeg !== null;
          const visible = !isAnyActive || isActive;
          return (
            <g key={`label-${leg.id}`}>
              <text
                x={x - 18}
                y={y - 12}
                fill={leg.color}
                fontSize="11"
                fontFamily="monospace"
                fontWeight="bold"
                opacity={visible ? (isActive ? 1 : 0.4) : 0.05}
                className="transition-all duration-500 cursor-pointer"
                onClick={() => setActiveLeg(isActive ? null : leg.id)}
              >
                {leg.legNumber}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   MOBILE LEG SELECTOR
   ══════════════════════════════════════════════════════════════════════════ */
function MobileLegSelector({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <Compass className="w-4 h-4 text-[#FF4D00]" />
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-white/50">
          Select a Leg
        </span>
      </div>
      <div className="flex gap-3 overflow-x-auto pb-4" style={{ scrollbarWidth: "none" }}>
        {routeLegs.map((leg) => (
          <button
            key={leg.id}
            suppressHydrationWarning
            onClick={() => setActiveLeg(activeLeg === leg.id ? null : leg.id)}
            className={`shrink-0 px-4 py-3 border transition-all text-left ${
              activeLeg === leg.id
                ? "border-[#FF4D00] bg-[#FF4D00]/10"
                : "border-white/10 hover:border-white/30"
            }`}
          >
            <div className="text-[10px] font-mono font-bold tracking-widest text-white/40 mb-1">
              LEG {leg.legNumber}
            </div>
            <div className="text-sm font-display font-medium text-white whitespace-nowrap">
              {leg.name}
            </div>
          </button>
        ))}
      </div>
      {/* Mini map when a leg is active */}
      <AnimatePresence>
        {activeLeg && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              <svg
                viewBox={`0 0 ${SVG_W} ${SVG_H}`}
                className="w-full max-h-[40vh]"
              >
                <AfricaOutline className="fill-white/[0.03] stroke-white/[0.08] stroke-[1.5]" />
                <MadagascarOutline className="fill-white/[0.03] stroke-white/[0.08] stroke-[1.5]" />
                {routeLegs.map((leg) => {
                  const pathD = buildRoutePath(leg.keyCities);
                  const isActive = activeLeg === leg.id;
                  return (
                    <g key={leg.id}>
                      <path
                        d={pathD}
                        fill="none"
                        stroke={leg.color}
                        strokeWidth={isActive ? 3 : 1}
                        opacity={isActive ? 0.9 : 0.1}
                        className="transition-all duration-500"
                      />
                    </g>
                  );
                })}
                {routeLegs
                  .filter((l) => l.id === activeLeg)
                  .map((leg) =>
                    leg.keyCities.map((city) => {
                      const { x, y } = project(city.lat, city.lng);
                      return (
                        <g key={city.name}>
                          <circle cx={x} cy={y} r={8} fill={leg.color} opacity={0.2} />
                          <circle cx={x} cy={y} r={3} fill={leg.color} />
                          <text
                            x={x + 8}
                            y={y + 4}
                            fill="white"
                            fontSize="10"
                            fontFamily="monospace"
                            fontWeight="bold"
                          >
                            {city.name}
                          </text>
                        </g>
                      );
                    })
                  )}
              </svg>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   LEG DETAIL SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function LegDetailSection({
  leg,
  isActive,
  onSetActive,
  onClearActive,
}: {
  leg: RouteLeg;
  isActive: boolean;
  onSetActive: () => void;
  onClearActive: () => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });
  const isEven = leg.legNumber % 2 === 0;

  return (
    <div
      ref={ref}
      id={`leg-${leg.id}`}
      className={`border-b border-[#111111]/10 ${
        isEven ? "bg-[#FAFAFA]" : "bg-white"
      }`}
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="px-6 md:px-12 lg:px-16 py-16 md:py-24"
      >
        {/* Leg Header */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-3 h-3"
              style={{ backgroundColor: leg.color }}
            />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00]">
              Leg {leg.legNumber} of {routeLegs.length}
            </span>
          </div>
          <h2 className="text-[36px] sm:text-[48px] md:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-4">
            {leg.name}
          </h2>
          <div className="flex flex-wrap items-center gap-4 text-[#111111]/50">
            <span className="text-lg font-display font-medium italic font-serif">
              {leg.subtitle}
            </span>
            <span className="text-[11px] font-mono font-bold tracking-widest uppercase px-3 py-1 border border-[#111111]/10">
              {leg.hubCount} Hubs
            </span>
          </div>
          <div className="flex flex-wrap gap-2 mt-4">
            {leg.countries.map((c) => (
              <span
                key={c}
                className="text-[11px] font-mono tracking-wide text-[#111111]/40"
              >
                {c}
              </span>
            ))}
          </div>
        </div>

        {/* Historical Anchor */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-4">
            <Anchor className="w-4 h-4 text-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              Historical Anchor
            </span>
          </div>
          <p className="text-[18px] md:text-[20px] leading-[1.8] text-[#111111]/70 font-medium max-w-3xl font-serif italic">
            {leg.historicalAnchor}
          </p>
        </div>

        {/* Core Flows */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Flame className="w-4 h-4 text-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              Core Flows
            </span>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {[
              { icon: Package, label: "Goods", value: leg.coreFlows.goods },
              { icon: Banknote, label: "Capital", value: leg.coreFlows.capital },
              { icon: Database, label: "Data", value: leg.coreFlows.data },
              { icon: Users, label: "People", value: leg.coreFlows.people },
            ].map((flow) => (
              <div
                key={flow.label}
                className="border border-[#111111]/10 p-5 hover:border-[#111111]/20 transition-colors"
              >
                <div className="flex items-center gap-2 mb-2">
                  <flow.icon className="w-4 h-4 text-[#FF4D00]" />
                  <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#111111]/40">
                    {flow.label}
                  </span>
                </div>
                <p className="text-sm text-[#111111]/70 font-medium leading-[1.6]">
                  {flow.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* The Friction */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-6">
            <Flame className="w-4 h-4 text-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              The Friction
            </span>
          </div>
          <div className="space-y-3">
            {leg.friction.map((f, i) => (
              <div
                key={i}
                className="flex items-start gap-3 text-[#111111]/70 font-medium"
              >
                <span className="text-[#FF4D00] font-mono text-sm mt-0.5">→</span>
                <span className="text-base md:text-lg leading-[1.6]">{f}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Route Deal Thesis */}
        <div className="mb-12 md:mb-16">
          <div
            className="border-l-4 pl-6 md:pl-8 py-6"
            style={{ borderColor: leg.color }}
          >
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00]">
                Route Deal Thesis
              </span>
            </div>
            <h3 className="text-2xl md:text-3xl font-display font-medium mb-4">
              {leg.routeDealThesis.title}
            </h3>
            <p className="text-base md:text-lg leading-[1.8] text-[#111111]/60 font-medium max-w-2xl">
              {leg.routeDealThesis.description}
            </p>
          </div>
        </div>

        {/* Signature Route Deals */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              Signature Route Deals
            </span>
          </div>
          <div className="space-y-3">
            {leg.signatureDeals.map((deal, i) => (
              <DealCard key={i} deal={deal} legColor={leg.color} index={i} />
            ))}
          </div>
        </div>

        {/* Cultural Weaving */}
        <div className="mb-12 md:mb-16">
          <div className="flex items-center gap-2 mb-6">
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              Cultural Weaving
            </span>
          </div>
          <div className="grid sm:grid-cols-3 gap-6">
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00] mb-3">
                Commons Feast
              </div>
              <p className="text-sm text-[#111111]/60 font-medium leading-[1.7] font-serif italic">
                {leg.culturalWeaving.commonsFeast}
              </p>
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00] mb-3">
                Heritage Walk
              </div>
              <p className="text-sm text-[#111111]/60 font-medium leading-[1.7] font-serif italic">
                {leg.culturalWeaving.heritageWalk}
              </p>
            </div>
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00] mb-3">
                Ritual Closing
              </div>
              <p className="text-sm text-[#111111]/60 font-medium leading-[1.7] font-serif italic">
                {leg.culturalWeaving.ritualClosing}
              </p>
            </div>
          </div>
        </div>

        {/* Key Cities */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <MapPin className="w-4 h-4 text-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
              Key Cities
            </span>
          </div>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {leg.keyCities.map((city) => (
              <div key={city.name} className="flex items-start gap-3">
                <div
                  className="w-2 h-2 rounded-full mt-2 shrink-0"
                  style={{ backgroundColor: leg.color }}
                />
                <div>
                  <div className="font-display font-medium text-base">
                    {city.name}
                  </div>
                  <div className="text-sm text-[#111111]/50 leading-[1.5]">
                    {city.description}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   DEAL CARD (expandable)
   ══════════════════════════════════════════════════════════════════════════ */
function DealCard({
  deal,
  legColor,
  index,
}: {
  deal: RouteLeg["signatureDeals"][number];
  legColor: string;
  index: number;
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border border-[#111111]/10">
      <button
        suppressHydrationWarning
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-4 flex items-center justify-between text-left group gap-4"
      >
        <div className="flex items-center gap-4">
          <span
            className="text-[10px] font-mono font-bold tracking-widest shrink-0"
            style={{ color: legColor }}
          >
            {deal.duration}
          </span>
          <span className="font-display font-medium text-base md:text-lg group-hover:text-[#FF4D00] transition-colors">
            {deal.name}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 shrink-0 text-[#111111]/30 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 border-t border-[#111111]/5 pt-4">
              <p className="text-sm text-[#111111]/60 font-medium mb-3">
                {deal.focus}
              </p>
              <div className="space-y-1">
                {deal.inclusions.map((inc, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-sm text-[#111111]/50"
                  >
                    <ChevronRight className="w-3 h-3 text-[#FF4D00] shrink-0" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   THE JOURNEY SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function JourneySection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10"
    >
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6 block">
            The Journey
          </span>
          <h2 className="text-[32px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.95] mb-6">
            Annual Cohort<br />
            <em className="font-serif italic font-normal text-[#111111]/40">
              Architecture
            </em>
          </h2>
          <p className="text-lg md:text-xl text-[#111111]/50 font-medium leading-relaxed max-w-2xl mb-16">
            The Routes run on climate, not calendar. Each leg is timed to
            seasonal windows that maximize mobility and minimize friction.
          </p>
        </motion.div>

        {/* Schedule Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="mb-20"
        >
          {/* Desktop table */}
          <div className="hidden md:block border border-[#111111]/10">
            <div className="grid grid-cols-12 gap-0 bg-[#111111] text-white px-6 py-3">
              <div className="col-span-2 text-[10px] font-mono font-bold tracking-[0.15em] uppercase">
                Period
              </div>
              <div className="col-span-4 text-[10px] font-mono font-bold tracking-[0.15em] uppercase">
                Leg
              </div>
              <div className="col-span-2 text-[10px] font-mono font-bold tracking-[0.15em] uppercase">
                Hubs
              </div>
              <div className="col-span-4 text-[10px] font-mono font-bold tracking-[0.15em] uppercase">
                Climate Note
              </div>
            </div>
            {annualSchedule.map((s, i) => (
              <div
                key={s.legId}
                className={`grid grid-cols-12 gap-0 px-6 py-4 border-t border-[#111111]/10 ${
                  i % 2 === 1 ? "bg-[#FAFAFA]" : "bg-white"
                }`}
              >
                <div className="col-span-2 text-sm font-mono font-bold text-[#111111]/50">
                  {s.period}
                </div>
                <div className="col-span-4 text-base font-display font-medium">
                  {s.leg}
                </div>
                <div className="col-span-2 text-sm font-mono text-[#111111]/50">
                  {s.hubs}
                </div>
                <div className="col-span-4 text-sm text-[#111111]/50 flex items-center gap-2">
                  <Sun className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" />
                  {s.climateNote}
                </div>
              </div>
            ))}
          </div>

          {/* Mobile cards */}
          <div className="md:hidden space-y-3">
            {annualSchedule.map((s) => (
              <div
                key={s.legId}
                className="border border-[#111111]/10 p-4"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00]">
                    {s.period}
                  </span>
                  <span className="text-[10px] font-mono text-[#111111]/40">
                    {s.hubs}
                  </span>
                </div>
                <div className="font-display font-medium text-lg mb-2">
                  {s.leg}
                </div>
                <div className="flex items-center gap-2 text-sm text-[#111111]/50">
                  <Sun className="w-3.5 h-3.5 text-[#FF4D00] shrink-0" />
                  {s.climateNote}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Daily Rhythm + What You Leave With */}
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Clock className="w-4 h-4 text-[#FF4D00]" />
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                Daily Rhythm Per Hub
              </span>
            </div>
            <div className="space-y-4">
              {[
                { time: "06:00", desc: "Dawn patrol — market visit, port walk, or field deployment" },
                { time: "09:00", desc: "Deal room — structured sprint on the signature route deal" },
                { time: "12:00", desc: "Commons feast — shared meal with local operators and partners" },
                { time: "14:00", desc: "Deep work — prototyping, API integration, or regulatory mapping" },
                { time: "17:00", desc: "Heritage walk — curated walk through the hub's trade history" },
                { time: "19:00", desc: "Ritual closing — reflection, documentation, and intention setting" },
              ].map((r) => (
                <div key={r.time} className="flex items-start gap-4">
                  <span className="text-[11px] font-mono font-bold text-[#FF4D00] shrink-0 w-12 pt-0.5">
                    {r.time}
                  </span>
                  <span className="text-sm text-[#111111]/60 font-medium leading-[1.6]">
                    {r.desc}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          >
            <div className="flex items-center gap-2 mb-6">
              <Compass className="w-4 h-4 text-[#FF4D00]" />
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                What You Leave With
              </span>
            </div>
            <div className="space-y-4">
              {[
                "A signed Route Deal — a commercial agreement with at least one counterparty across the leg",
                "A Playbook — codified operating procedures for every friction point encountered",
                "A Network — direct relationships with operators, regulators, and capital sources across the leg",
                "A Worldview — firsthand understanding of how 80% of global trade actually moves",
                "A Covenant — membership in the Routes alumni network, with lifelong access to every hub",
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <span className="text-[#FF4D00] font-mono text-sm mt-0.5">→</span>
                  <span className="text-sm text-[#111111]/60 font-medium leading-[1.6]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   THE INVITATION (CTA)
   ══════════════════════════════════════════════════════════════════════════ */
function InvitationSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 bg-[#111111] text-white"
    >
      <div className="w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] inline-block mb-6">
            The Invitation
          </span>
          <h2 className="text-[36px] sm:text-[48px] md:text-[60px] lg:text-[72px] font-display font-medium tracking-[-0.03em] leading-[0.9] mb-8 uppercase">
            The Routes is not a program.
            <br />
            <span className="text-[#FF4D00]">It is a covenant.</span>
          </h2>
          <p className="text-lg md:text-xl text-white/40 font-medium leading-[1.6] max-w-lg">
            Whether you&apos;re a founder, investor, or sovereign partner —
            there&apos;s a place on the Route for those who refuse to build in
            isolation. For those who understand that the next frontier isn&apos;t
            a metaphor. It&apos;s a map.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="flex flex-col gap-6"
        >
          <Link
            to="/programs"
            className="group flex items-center justify-between border border-white/20 px-8 py-6 hover:bg-white/5 transition-colors"
          >
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mb-2">
                For Founders
              </div>
              <div className="text-lg md:text-xl font-display font-medium">
                Explore Programs
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] transition-all">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/capital"
            className="group flex items-center justify-between border border-white/20 px-8 py-6 hover:bg-white/5 transition-colors"
          >
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mb-2">
                For Investors
              </div>
              <div className="text-lg md:text-xl font-display font-medium">
                Deploy Capital
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] transition-all">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>

          <Link
            to="/join"
            className="group flex items-center justify-between border border-white/20 px-8 py-6 hover:bg-white/5 transition-colors"
          >
            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mb-2">
                For Sovereign Partners
              </div>
              <div className="text-lg md:text-xl font-display font-medium">
                Build With Us
              </div>
            </div>
            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-[#FF4D00] group-hover:border-[#FF4D00] transition-all">
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
