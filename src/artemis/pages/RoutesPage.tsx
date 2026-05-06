"use client";

import { useRef, useState } from "react";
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
  Check,
  Globe,
  Building2,
  Route,
  UserCheck,
  Sparkles,
} from "lucide-react";
import { Link } from "@/artemis/router";
import {
  routeLegs,
  annualSchedule,
  routeMetrics,
  arcPricing,
  fullRoutePricing,
  arcImages,
} from "@/artemis/data/routes";
import type { RouteLeg, KeyCity } from "@/artemis/data/routes";

/* ══════════════════════════════════════════════════════════════════════════
   MAP PROJECTION — Equirectangular, same system for continents + cities
   ══════════════════════════════════════════════════════════════════════════ */

const MAP_BOUNDS = { latMin: -36, latMax: 55, lngMin: -18, lngMax: 58 };
const VB_W = 760;
const VB_H = 910;

function project(lat: number, lng: number) {
  const x = ((lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin)) * VB_W;
  const y = ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * VB_H;
  return { x, y };
}

function latLngToPercent(lat: number, lng: number): { left: string; top: string } {
  const leftPct = ((lng - MAP_BOUNDS.lngMin) / (MAP_BOUNDS.lngMax - MAP_BOUNDS.lngMin)) * 100;
  const topPct = ((MAP_BOUNDS.latMax - lat) / (MAP_BOUNDS.latMax - MAP_BOUNDS.latMin)) * 100;
  return { left: `${leftPct}%`, top: `${topPct}%` };
}

/* ══════════════════════════════════════════════════════════════════════════
   CONTINENT OUTLINES — Simplified SVG paths (equirectangular projection)
   Traced from real coordinates, using same project() as city dots
   ══════════════════════════════════════════════════════════════════════════ */

function ContinentOutlines() {
  /* Africa outline — clockwise from NW Morocco */
  const africaPts = [
    [36, -6], [35, -10], [32, -10], [28, -13], [24, -16], [21, -17],
    [15, -17], [12, -16], [8, -13], [5, -8], [5, -2], [4, 1],
    [6, 3], [4, 8], [0, 9], [-4, 12], [-6, 13], [-12, 14],
    [-17, 12], [-22, 14], [-29, 17], [-34, 18], [-35, 20],
    [-34, 25], [-33, 28], [-27, 33], [-22, 36], [-15, 41],
    [-10, 40], [-7, 39], [0, 42], [3, 45], [5, 49], [12, 51],
    [12, 44], [15, 40], [18, 38], [20, 37], [22, 36], [27, 34],
    [30, 33], [31, 30], [31, 25], [33, 20], [32, 15], [37, 10],
    [37, 5], [36, 0], [36, -2], [36, -6],
  ].map(([lat, lng]) => project(lat, lng));

  /* Madagascar */
  const madagascarPts = [
    [-12, 49], [-14, 50], [-16, 50], [-20, 49], [-24, 47],
    [-25, 44], [-22, 44], [-18, 44], [-14, 46], [-12, 49],
  ].map(([lat, lng]) => project(lat, lng));

  /* Iberian Peninsula (Spain/Portugal) */
  const iberiaPts = [
    [37, -9], [37, -5], [36, -5], [37, -2], [38, 0],
    [40, 0], [43, -2], [44, -9], [42, -9], [37, -9],
  ].map(([lat, lng]) => project(lat, lng));

  /* Italy (simplified boot) */
  const italyPts = [
    [44, 8], [46, 12], [44, 13], [42, 14], [40, 16],
    [38, 16], [37, 15], [39, 17], [41, 16], [42, 14],
    [44, 12], [44, 8],
  ].map(([lat, lng]) => project(lat, lng));

  /* Arabian Peninsula */
  const arabiaPts = [
    [30, 34], [30, 35], [28, 36], [30, 42], [28, 48],
    [22, 56], [16, 53], [13, 44], [15, 43], [20, 40],
    [25, 37], [28, 35], [30, 34],
  ].map(([lat, lng]) => project(lat, lng));

  /* Southern Turkey / Levant hint */
  const levantPts = [
    [36, 36], [37, 36], [37, 38], [36, 37], [36, 36],
  ].map(([lat, lng]) => project(lat, lng));

  const toPathD = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ") + " Z";

  return (
    <g>
      <path d={toPathD(africaPts)} className="fill-[#111111]/[0.04] stroke-[#111111]/[0.12] stroke-[0.8]" />
      <path d={toPathD(madagascarPts)} className="fill-[#111111]/[0.04] stroke-[#111111]/[0.12] stroke-[0.8]" />
      <path d={toPathD(iberiaPts)} className="fill-[#111111]/[0.03] stroke-[#111111]/[0.08] stroke-[0.6]" />
      <path d={toPathD(italyPts)} className="fill-[#111111]/[0.03] stroke-[#111111]/[0.08] stroke-[0.6]" />
      <path d={toPathD(arabiaPts)} className="fill-[#111111]/[0.03] stroke-[#111111]/[0.08] stroke-[0.6]" />
      <path d={toPathD(levantPts)} className="fill-[#111111]/[0.02] stroke-[#111111]/[0.06] stroke-[0.4]" />
    </g>
  );
}



/* ══════════════════════════════════════════════════════════════════════════
   ROUTES PAGE
   ══════════════════════════════════════════════════════════════════════════ */
export function RoutesPage() {
  const [activeLeg, setActiveLeg] = useState<string | null>(null);
  const [expandedLeg, setExpandedLeg] = useState<string | null>(null);

  return (
    <div className="bg-[#FAFAFA] text-[#111111]">
      <HeroSection />
      <PreambleSection />
      <MapSection
        activeLeg={activeLeg}
        setActiveLeg={setActiveLeg}
      />
      <ArcAccordion
        expandedLeg={expandedLeg}
        setExpandedLeg={setExpandedLeg}
        activeLeg={activeLeg}
        setActiveLeg={setActiveLeg}
      />
      <JourneySection />
      <PricingSection />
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
      {/* Background image */}
      <div className="absolute inset-0 pointer-events-none">
        <img
          src="/routes/world-map-hero.png"
          alt=""
          className="w-full h-full object-cover opacity-[0.08]"
        />
      </div>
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
            The<br />
            Routes.
          </h1>
          <p className="text-xl md:text-2xl lg:text-3xl leading-relaxed text-white/40 font-medium max-w-2xl mb-16">
            The Circulatory System of the World.
          </p>

          <div className="flex flex-wrap gap-4">
            {[
              { value: "6", label: "Legs" },
              { value: "190", label: "Hub Cities" },
              { value: "35+", label: "Countries" },
              { value: "100", label: "Xcitizens/yr" },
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
            <span className="text-[#FF4D00]">lie</span>.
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
              through conquest, but through <span>flow</span>.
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
              <span className="text-[#FF4D00]">
                {routeMetrics.countries} countries.
              </span>{" "}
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
   MAP SECTION — Newlab-style: static map image + positioned city dots
   ══════════════════════════════════════════════════════════════════════════ */
function MapSection({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="border-b border-[#111111]/10">
      {/* Section label + filter buttons */}
      <div className="py-12 md:py-16 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10">
        <div className="w-full max-w-7xl mx-auto">
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6 block">
            The Six Legs — Interactive Map
          </span>
          <div className="flex flex-wrap gap-2">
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
        </div>
      </div>

      {/* Map container with static image + positioned dots */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="py-8 md:py-12 px-6 md:px-12 lg:px-20 bg-white"
      >
        <div className="w-full max-w-5xl mx-auto">
          <NewlabStyleMap activeLeg={activeLeg} setActiveLeg={setActiveLeg} />
        </div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   NEWLAB-STYLE MAP — Full SVG map with continent outlines, city dots,
   route arcs, hover cards (like Newlab's map-drop component)
   ══════════════════════════════════════════════════════════════════════════ */
function NewlabStyleMap({
  activeLeg,
  setActiveLeg,
}: {
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);
  const isAnyActive = activeLeg !== null;

  const scrollToLeg = (legId: string) => {
    const el = document.getElementById(`leg-${legId}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="relative w-full" style={{ aspectRatio: `${VB_W} / ${VB_H}` }}>
      {/* SVG map layer — continents, arcs, dots */}
      <svg
        viewBox={`0 0 ${VB_W} ${VB_H}`}
        className="absolute inset-0 w-full h-full"
        style={{ zIndex: 1 }}
      >
        {/* Subtle grid lines for geographic reference */}
        {[0, 10, 20, 30].map((lat) => {
          const { y } = project(lat, MAP_BOUNDS.lngMin);
          return (
            <line key={`lat${lat}`} x1={0} y1={y} x2={VB_W} y2={y}
              stroke="#111111" strokeWidth={0.3} opacity={0.04} />
          );
        })}
        {[-10, -20, -30].map((lat) => {
          const { y } = project(lat, MAP_BOUNDS.lngMin);
          return (
            <line key={`lat${lat}`} x1={0} y1={y} x2={VB_W} y2={y}
              stroke="#111111" strokeWidth={0.3} opacity={0.04} />
          );
        })}
        {[0, 10, 20, 30, 40, 50].map((lng) => {
          const { x } = project(MAP_BOUNDS.latMax, lng);
          return (
            <line key={`lng${lng}`} x1={x} y1={0} x2={x} y2={VB_H}
              stroke="#111111" strokeWidth={0.3} opacity={0.04} />
          );
        })}

        {/* Continent outlines */}
        <ContinentOutlines />

        {/* Route arcs between cities */}
        {routeLegs.map((leg) => {
          const isActive = activeLeg === leg.id;
          const visible = !isAnyActive || isActive;
          const cities = leg.keyCities;
          if (cities.length < 2) return null;

          const pts = cities.map((c) => project(c.lat, c.lng));
          let d = `M ${pts[0].x.toFixed(1)},${pts[0].y.toFixed(1)}`;
          for (let i = 1; i < pts.length; i++) {
            const prev = pts[i - 1];
            const curr = pts[i];
            const cx = (prev.x + curr.x) / 2;
            const cy = Math.min(prev.y, curr.y) - 20;
            d += ` Q ${cx.toFixed(1)},${cy.toFixed(1)} ${curr.x.toFixed(1)},${curr.y.toFixed(1)}`;
          }

          return (
            <path
              key={leg.id}
              d={d}
              fill="none"
              stroke={leg.color}
              strokeWidth={isActive ? 2.5 : 1.5}
              opacity={visible ? (isActive ? 0.6 : 0.25) : 0.04}
              strokeDasharray={isActive ? "none" : "6 4"}
              className="transition-all duration-500"
            />
          );
        })}

        {/* City dots */}
        {routeLegs.map((leg) => {
          const isActive = activeLeg === leg.id;
          const visible = !isAnyActive || isActive;

          return leg.keyCities.map((city) => {
            const { x, y } = project(city.lat, city.lng);
            const isHovered = hoveredCity === `${leg.id}-${city.name}`;
            const dotOpacity = visible ? (isActive ? 1 : isHovered ? 1 : 0.45) : 0.06;
            const ringRadius = isHovered ? 14 : isActive ? 9 : 5;
            const dotRadius = isHovered ? 5 : isActive ? 4 : 3;

            return (
              <g
                key={`${leg.id}-${city.name}`}
                className="cursor-pointer"
                onMouseEnter={() => setHoveredCity(`${leg.id}-${city.name}`)}
                onMouseLeave={() => setHoveredCity(null)}
                onClick={() => {
                  setActiveLeg(isActive ? null : leg.id);
                  if (!isActive) scrollToLeg(leg.id);
                }}
              >
                {/* Outer pulse ring */}
                <circle
                  cx={x} cy={y} r={ringRadius}
                  fill={leg.color}
                  opacity={isHovered ? 0.15 : isActive ? 0.08 : 0.04}
                  className="transition-all duration-300"
                />
                {/* White ring (border effect) */}
                {isActive && (
                  <circle cx={x} cy={y} r={dotRadius + 2}
                    fill="white" opacity={0.9} className="transition-all duration-300" />
                )}
                {/* Inner dot */}
                <circle
                  cx={x} cy={y} r={dotRadius}
                  fill={leg.color}
                  opacity={dotOpacity}
                  className="transition-all duration-300"
                />
                {/* City name label — always show for active leg, on hover for others */}
                {(isHovered || (isActive && visible)) && (
                  <g className="pointer-events-none">
                    <rect
                      x={x + 10}
                      y={y - 8}
                      width={city.name.length * 6.5 + 14}
                      height={16}
                      rx={2}
                      fill={isActive ? leg.color : "#111111"}
                      opacity={isHovered ? 0.95 : 0.75}
                    />
                    <text
                      x={x + 17}
                      y={y + 3}
                      fill="white"
                      fontSize="8.5"
                      fontFamily="monospace"
                      fontWeight="bold"
                      opacity={isHovered ? 1 : 0.9}
                    >
                      {city.name}
                    </text>
                  </g>
                )}
              </g>
            );
          });
        })}

        {/* Leg number badges */}
        {routeLegs.map((leg) => {
          const firstCity = leg.keyCities[0];
          if (!firstCity) return null;
          const { x, y } = project(firstCity.lat, firstCity.lng);
          const isActive = activeLeg === leg.id;
          const visible = !isAnyActive || isActive;

          return (
            <g
              key={`badge-${leg.id}`}
              className="cursor-pointer"
              onClick={() => setActiveLeg(isActive ? null : leg.id)}
              opacity={visible ? (isActive ? 1 : 0.5) : 0.05}
            >
              <circle cx={x - 16} cy={y - 16} r={9}
                fill={leg.color} className="transition-all duration-500" />
              <text
                x={x - 16} y={y - 12.5}
                fill="white" fontSize="9" fontFamily="monospace" fontWeight="bold"
                textAnchor="middle" className="pointer-events-none"
              >
                {leg.legNumber}
              </text>
            </g>
          );
        })}
      </svg>

      {/* HTML hover cards — positioned via percentages matching SVG projection */}
      <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 2 }}>
        {routeLegs.map((leg) => {
          const isActive = activeLeg === leg.id;
          const visible = !isAnyActive || isActive;

          return leg.keyCities.map((city) => {
            const pos = latLngToPercent(city.lat, city.lng);
            const isHovered = hoveredCity === `${leg.id}-${city.name}`;

            return (
              <div
                key={`card-${leg.id}-${city.name}`}
                className={`absolute -translate-x-1/2 pointer-events-auto transition-all duration-300 ${
                  isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
                }`}
                style={{ left: pos.left, top: `calc(${pos.top} + 2%)`, minWidth: 190 }}
              >
                <div className="bg-white border border-[#111111]/10 shadow-lg px-4 py-3">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: leg.color }} />
                    <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase" style={{ color: leg.color }}>
                      Leg {leg.legNumber}
                    </span>
                  </div>
                  <div className="font-display font-medium text-sm text-[#111111] mb-1">
                    {city.name}
                  </div>
                  <p className="text-[11px] text-[#111111]/50 leading-[1.4]">
                    {city.description}
                  </p>
                  <div className="mt-2 pt-2 border-t border-[#111111]/8">
                    <button
                      className="text-[9px] font-mono font-bold tracking-wider uppercase hover:opacity-70 transition-opacity"
                      style={{ color: leg.color }}
                      onClick={() => scrollToLeg(leg.id)}
                    >
                      View Leg {leg.legNumber} →
                    </button>
                  </div>
                </div>
              </div>
            );
          });
        })}
      </div>
    </div>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   ARC ACCORDION — Expandable sections per leg (no dark bands)
   ══════════════════════════════════════════════════════════════════════════ */
function ArcAccordion({
  expandedLeg,
  setExpandedLeg,
  activeLeg,
  setActiveLeg,
}: {
  expandedLeg: string | null;
  setExpandedLeg: (id: string | null) => void;
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <section ref={ref} className="border-b border-[#111111]/10">
      <div className="py-12 md:py-16 px-6 md:px-12 lg:px-20 border-b border-[#111111]/10">
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00]">
          The Arcs — In Detail
        </span>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="px-6 md:px-12 lg:px-20 py-6 md:py-8"
      >
        <div className="w-full max-w-7xl mx-auto space-y-2">
          {routeLegs.map((leg) => {
            const isExpanded = expandedLeg === leg.id;
            return (
              <LegAccordionPanel
                key={leg.id}
                leg={leg}
                isExpanded={isExpanded}
                onToggle={() =>
                  setExpandedLeg(isExpanded ? null : leg.id)
                }
                activeLeg={activeLeg}
                setActiveLeg={setActiveLeg}
              />
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════════════════
   LEG ACCORDION PANEL — Single expandable panel per leg
   ══════════════════════════════════════════════════════════════════════════ */
function LegAccordionPanel({
  leg,
  isExpanded,
  onToggle,
  activeLeg,
  setActiveLeg,
}: {
  leg: RouteLeg;
  isExpanded: boolean;
  onToggle: () => void;
  activeLeg: string | null;
  setActiveLeg: (id: string | null) => void;
}) {
  const images = arcImages[leg.id] || [];

  return (
    <div
      id={`leg-${leg.id}`}
      className={`border transition-colors ${
        isExpanded ? "border-[#111111]/20 bg-white" : "border-[#111111]/10 bg-white hover:border-[#111111]/20"
      }`}
    >
      {/* Header row */}
      <button
        suppressHydrationWarning
        onClick={onToggle}
        className="w-full px-5 md:px-6 py-5 flex items-center justify-between text-left group gap-4"
      >
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <div
            className="w-4 h-4 shrink-0 rounded-full"
            style={{ backgroundColor: leg.color }}
          />
          <span
            className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase shrink-0"
            style={{ color: leg.color }}
          >
            Leg {leg.legNumber}
          </span>
          <span className="font-display font-medium text-lg md:text-xl group-hover:text-[#FF4D00] transition-colors truncate">
            {leg.name}
          </span>
          <span className="hidden md:inline text-[11px] font-mono tracking-wide text-[#111111]/30 shrink-0">
            {leg.subtitle}
          </span>
          <span className="hidden sm:inline text-[11px] font-mono tracking-wide text-[#111111]/30 shrink-0">
            {leg.hubCount} Hubs
          </span>
        </div>
        <ChevronDown
          className={`w-5 h-5 shrink-0 text-[#111111]/30 transition-transform duration-300 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Expandable content */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className="px-5 md:px-6 pb-6 border-t border-[#111111]/8 pt-6">
              {/* Countries as tag pills */}
              <div className="flex flex-wrap gap-2 mb-6">
                {leg.countries.map((c) => (
                  <span
                    key={c}
                    className="text-[11px] font-mono tracking-wide px-3 py-1 border border-[#111111]/10 text-[#111111]/50"
                  >
                    {c}
                  </span>
                ))}
              </div>

              {/* Static image collage */}
              {images.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-8">
                  {images.map((img, i) => (
                    <div
                      key={i}
                      className="h-[160px] md:h-[200px] overflow-hidden border border-[#111111]/8"
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                        loading="lazy"
                      />
                    </div>
                  ))}
                </div>
              )}

              {/* Historical Anchor + Core Flows side by side */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Anchor className="w-4 h-4" style={{ color: leg.color }} />
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                      Historical Anchor
                    </span>
                  </div>
                  <p className="text-base md:text-lg leading-[1.7] text-[#111111]/70 font-medium">
                    {leg.historicalAnchor}
                  </p>
                  <p className="mt-3 text-sm text-[#111111]/35 font-medium">
                    {leg.coreGeography}
                  </p>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Flame className="w-4 h-4" style={{ color: leg.color }} />
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                      Core Flows
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { icon: Package, label: "Goods", value: leg.coreFlows.goods },
                      { icon: Banknote, label: "Capital", value: leg.coreFlows.capital },
                      { icon: Database, label: "Data", value: leg.coreFlows.data },
                      { icon: Users, label: "People", value: leg.coreFlows.people },
                    ].map((flow) => (
                      <div key={flow.label} className="p-3 border border-[#111111]/6">
                        <div className="flex items-center gap-2 mb-2">
                          <flow.icon className="w-3.5 h-3.5" style={{ color: leg.color }} />
                          <span className="text-[9px] font-mono font-bold tracking-[0.15em] uppercase text-[#111111]/40">
                            {flow.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#111111]/55 font-medium leading-[1.5]">
                          {flow.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Route Deal Thesis */}
              <div
                className="border-l-3 pl-5 py-4 mb-8"
                style={{ borderLeftColor: leg.color, borderLeftWidth: 3 }}
              >
                <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-2 block">
                  Route Deal Thesis
                </span>
                <h3 className="text-xl md:text-2xl font-display font-medium mb-3">
                  {leg.routeDealThesis.title}
                </h3>
                <p className="text-sm md:text-base leading-[1.7] text-[#111111]/55 font-medium">
                  {leg.routeDealThesis.description}
                </p>
              </div>

              {/* Friction + Cultural Weaving side by side */}
              <div className="grid md:grid-cols-2 gap-8 mb-8">
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-5 h-[2px]" style={{ backgroundColor: leg.color }} />
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                      The Friction
                    </span>
                  </div>
                  <div className="space-y-2">
                    {leg.friction.map((f, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span
                          className="text-[9px] font-mono font-bold mt-1.5 shrink-0 w-4 h-4 flex items-center justify-center"
                          style={{ backgroundColor: `${leg.color}15`, color: leg.color }}
                        >
                          {i + 1}
                        </span>
                        <span className="text-sm text-[#111111]/65 font-medium leading-[1.5]">{f}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-5 h-[2px]" style={{ backgroundColor: leg.color }} />
                    <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                      Cultural Weaving
                    </span>
                  </div>
                  <div className="space-y-4">
                    {[
                      { label: "Commons Feast", value: leg.culturalWeaving.commonsFeast, icon: Sun },
                      { label: "Heritage Walk", value: leg.culturalWeaving.heritageWalk, icon: Compass },
                      { label: "Ritual Closing", value: leg.culturalWeaving.ritualClosing, icon: Sparkles },
                    ].map((item) => (
                      <div key={item.label}>
                        <div className="flex items-center gap-2 mb-1">
                          <item.icon className="w-3 h-3" style={{ color: leg.color }} />
                          <span className="text-[9px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00]">
                            {item.label}
                          </span>
                        </div>
                        <p className="text-xs text-[#111111]/50 font-medium leading-[1.6] pl-5">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Signature Route Deals */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-5 h-[2px]" style={{ backgroundColor: leg.color }} />
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                    Signature Route Deals
                  </span>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  {leg.signatureDeals.map((deal, i) => (
                    <DealCard key={i} deal={deal} legColor={leg.color} index={i} />
                  ))}
                </div>
              </div>

              {/* Key Cities as tag pills */}
              <div>
                <div className="flex items-center gap-2 mb-4">
                  <MapPin className="w-4 h-4" style={{ color: leg.color }} />
                  <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#111111]/40">
                    Key Cities
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {leg.keyCities.map((city) => (
                    <span
                      key={city.name}
                      className="text-[11px] font-mono px-3 py-1.5 border text-[#111111]/60"
                      style={{ borderColor: `${leg.color}30` }}
                    >
                      <MapPin className="w-3 h-3 inline mr-1" style={{ color: leg.color }} />
                      {city.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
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
            Annual Cohort
            <br />
            <span className="text-[#111111]/40">Architecture</span>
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
                {
                  time: "06:00",
                  desc: "Dawn patrol — market visit, port walk, or field deployment",
                },
                {
                  time: "09:00",
                  desc: "Deal room — structured sprint on the signature route deal",
                },
                {
                  time: "12:00",
                  desc: "Commons feast — shared meal with local operators and partners",
                },
                {
                  time: "14:00",
                  desc: "Deep work — prototyping, API integration, or regulatory mapping",
                },
                {
                  time: "17:00",
                  desc: "Heritage walk — curated walk through the hub's trade history",
                },
                {
                  time: "19:00",
                  desc: "Ritual closing — reflection, documentation, and intention setting",
                },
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
                  <span className="text-[#FF4D00] font-mono text-sm mt-0.5">
                    →
                  </span>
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
   PRICING SECTION
   ══════════════════════════════════════════════════════════════════════════ */
function PricingSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      className="py-20 md:py-32 px-6 md:px-12 lg:px-20 border-t border-[#111111]/10 bg-white"
    >
      <div className="w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mb-16"
        >
          <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00] mb-6 block">
            Pricing
          </span>
          <h2 className="text-[32px] sm:text-[44px] md:text-[56px] lg:text-[64px] font-display font-medium tracking-[-0.03em] leading-[0.95] mb-6">
            Invest in the Journey
          </h2>
          <p className="text-lg md:text-xl text-[#111111]/50 font-medium leading-relaxed max-w-2xl">
            Each arc is a complete journey. The full route is a transformation.
            Choose your entry point.
          </p>
        </motion.div>

        {/* 6 per-arc pricing cards in 2x3 / 3x2 grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 mb-12">
          {arcPricing.map((pricing, i) => {
            const leg = routeLegs.find((l) => l.id === pricing.legId);
            if (!leg) return null;
            return (
              <motion.div
                key={pricing.legId}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.05 * i, ease: "easeOut" }}
                className="border border-[#111111]/10 p-6 hover:border-[#111111]/20 transition-colors flex flex-col"
              >
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-3 h-3 shrink-0"
                    style={{ backgroundColor: leg.color }}
                  />
                  <span className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#FF4D00]">
                    Leg {leg.legNumber}
                  </span>
                </div>
                <h3 className="text-xl font-display font-medium mb-1">
                  {leg.name}
                </h3>
                <p className="text-sm text-[#111111]/40 font-medium mb-6">
                  {leg.subtitle}
                </p>

                {/* Price */}
                <div className="mb-4">
                  <div className="text-3xl font-display font-medium">
                    ${pricing.pricePerPerson.toLocaleString()}
                  </div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#111111]/40 mt-1">
                    Per Person
                  </div>
                </div>
                <div className="mb-6">
                  <div
                    className="text-lg font-display font-medium"
                    style={{ color: leg.color }}
                  >
                    ${pricing.solidarityRate.toLocaleString()}
                  </div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-[#111111]/40 mt-0.5">
                    Solidarity Rate (Groups)
                  </div>
                </div>

                {/* Details */}
                <div className="flex gap-4 mb-6 text-sm">
                  <div>
                    <span className="font-display font-medium">
                      {pricing.durationWeeks}
                    </span>{" "}
                    <span className="text-[#111111]/40">weeks</span>
                  </div>
                  <div>
                    <span className="font-display font-medium">
                      {pricing.scholarshipsPerDeparture}
                    </span>{" "}
                    <span className="text-[#111111]/40">scholarships</span>
                  </div>
                </div>

                {/* Inclusions */}
                <div className="space-y-2 mb-6 flex-1">
                  {pricing.inclusions.map((inc, j) => (
                    <div
                      key={j}
                      className="flex items-start gap-2 text-sm text-[#111111]/60"
                    >
                      <Check
                        className="w-3.5 h-3.5 shrink-0 mt-0.5"
                        style={{ color: leg.color }}
                      />
                      <span>{inc}</span>
                    </div>
                  ))}
                </div>

                {/* CTA */}
                <a
                  href={`#leg-${leg.id}`}
                  className="inline-flex items-center justify-center gap-2 border px-6 py-3 text-sm font-mono font-bold tracking-wider uppercase transition-colors hover:bg-[#111111] hover:text-white"
                  style={{ borderColor: leg.color, color: leg.color }}
                >
                  Explore This Arc
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            );
          })}
        </div>

        {/* Featured Full Route Package */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="bg-[#1B1C1E] text-white p-8 md:p-12 border border-[#1B1C1E]"
        >
          <div className="flex items-center gap-3 mb-6">
            <Sparkles className="w-5 h-5 text-[#FF4D00]" />
            <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-[#FF4D00]">
              Full Route Package
            </span>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-start">
            <div>
              <h3 className="text-[28px] sm:text-[36px] md:text-[48px] font-display font-medium tracking-[-0.02em] leading-[0.95] mb-4">
                The Full Circumnavigation
              </h3>
              <p className="text-base md:text-lg text-white/40 font-medium leading-[1.7] mb-8">
                All six arcs. Twelve months. The complete journey from Lagos to
                Cairo, from the Gulf of Guinea to the Mediterranean gateways.
                One continuous route that builds on itself with every leg.
              </p>

              <div className="flex flex-wrap gap-8 mb-8">
                <div>
                  <div className="text-4xl md:text-5xl font-display font-medium text-[#FF4D00]">
                    ${fullRoutePricing.pricePerPerson.toLocaleString()}
                  </div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mt-1">
                    Per Person
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-display font-medium text-[#FF4D00]/80">
                    ${fullRoutePricing.solidarityRate.toLocaleString()}
                  </div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mt-1">
                    Solidarity Rate
                  </div>
                </div>
                <div>
                  <div className="text-3xl md:text-4xl font-display font-medium text-white">
                    {fullRoutePricing.durationMonths}
                  </div>
                  <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mt-1">
                    Months
                  </div>
                </div>
              </div>

              <button
                suppressHydrationWarning
                className="inline-flex items-center gap-2 bg-[#FF4D00] hover:bg-[#FF4D00]/90 text-white px-8 py-4 text-sm font-mono font-bold tracking-wider uppercase transition-colors"
              >
                Book for the Full Route
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div>
              <div className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-white/40 mb-4">
                Inclusions
              </div>
              <div className="space-y-3">
                {fullRoutePricing.inclusions.map((inc, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 text-sm text-white/60"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#FF4D00]" />
                    <span>{inc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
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
