import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, CheckCircle2, Compass, Mail, MessageSquare, Target } from 'lucide-react';
import { METHODOLOGY_STAGES } from '../data/methodology';

/* -------------------------------------------------------------------------- */
/* 1. HOME HERO — MOUNTAIN GROWTH PATH (kept cleanly inside its container)    */
/* -------------------------------------------------------------------------- */

const HERO_WAYPOINTS = [
  { label: 'Learn', index: '01', x: 88, y: 286, boxX: 36, boxY: 222, boxW: 104 },
  { label: 'Lead', index: '02', x: 202, y: 222, boxX: 150, boxY: 158, boxW: 100 },
  { label: 'Build', index: '03', x: 318, y: 158, boxX: 266, boxY: 94, boxW: 102 },
  { label: 'Grow', index: '04', x: 436, y: 94, boxX: 384, boxY: 30, boxW: 104 },
];

export function HeroPeakVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(prefersReducedMotion ? 3 : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setActiveIndex(3);
      return;
    }
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_WAYPOINTS.length);
    }, 1800);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  const activePoint = HERO_WAYPOINTS[activeIndex];

  return (
    <div className="relative h-[260px] sm:h-[310px] md:h-[330px] lg:h-[370px] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#C9A24B]/30 bg-[#1B4D3E]/55 shadow-xl shadow-black/25">
      <svg
        viewBox="0 0 540 360"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Ascending mountain growth diagram from Learn to Lead, Build, and Grow"
        className="h-full w-full"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <linearGradient id="emeraldPeakMain" x1="120" y1="350" x2="440" y2="65" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F2E26" />
            <stop offset="100%" stopColor="#1B4D3E" stopOpacity="0.92" />
          </linearGradient>
          <linearGradient id="goldGrowthGrad" x1="88" y1="286" x2="436" y2="94" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F7F1E3" />
            <stop offset="55%" stopColor="#C9A24B" />
            <stop offset="100%" stopColor="#C8694A" />
          </linearGradient>
        </defs>

        {/* Elevation Reference Lines */}
        <line x1="24" y1="90" x2="516" y2="90" stroke="#F7F1E3" strokeOpacity="0.08" strokeDasharray="4 6" />
        <line x1="24" y1="180" x2="516" y2="180" stroke="#F7F1E3" strokeOpacity="0.08" strokeDasharray="4 6" />
        <line x1="24" y1="270" x2="516" y2="270" stroke="#F7F1E3" strokeOpacity="0.08" strokeDasharray="4 6" />

        {/* Back Mountain Range */}
        <motion.path
          d="M12 350 L156 176 L278 258 L412 110 L528 242 L528 350 Z"
          fill="#0F2E26"
          fillOpacity="0.82"
          stroke="#F7F1E3"
          strokeOpacity="0.12"
          strokeWidth="1"
          initial={prefersReducedMotion ? false : { y: 28, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Foreground Geometric Summit */}
        <motion.path
          d="M44 350 L210 192 L306 250 L436 94 L528 350 Z"
          fill="url(#emeraldPeakMain)"
          stroke="#C9A24B"
          strokeOpacity="0.34"
          strokeWidth="1.25"
          initial={prefersReducedMotion ? false : { y: 36, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.05, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Subtle Gold Facet */}
        <motion.path
          d="M436 94 L306 250 L392 284 Z"
          fill="#C9A24B"
          fillOpacity="0.12"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        />

        {/* Growth Path */}
        <motion.path
          d="M 88 286 L 202 222 L 318 158 L 436 94"
          stroke="url(#goldGrowthGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.3, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        />

        {/* Connector Ticks + Waypoint Badges (strictly locked inside 540x360) */}
        {HERO_WAYPOINTS.map((wp, idx) => {
          const isReached = activeIndex === idx;
          return (
            <g key={wp.label}>
              <line
                x1={wp.x}
                y1={wp.y - 8}
                x2={wp.x}
                y2={wp.boxY + 34}
                stroke={isReached ? '#C9A24B' : '#F7F1E3'}
                strokeOpacity={isReached ? 0.8 : 0.25}
                strokeWidth="1.25"
                strokeDasharray="2 2"
              />
              <circle
                cx={wp.x}
                cy={wp.y}
                r={isReached ? 8.5 : 5.5}
                fill="#0F2E26"
                stroke={idx === 3 ? '#C8694A' : '#C9A24B'}
                strokeWidth="2"
              />
              <rect
                x={wp.boxX}
                y={wp.boxY}
                width={wp.boxW}
                height="34"
                rx="8"
                fill={isReached ? '#0F2E26' : '#0F2E26'}
                fillOpacity={isReached ? 0.96 : 0.84}
                stroke={isReached ? '#C9A24B' : '#F7F1E3'}
                strokeOpacity={isReached ? 1 : 0.25}
                strokeWidth={isReached ? 1.6 : 1}
              />
              <text
                x={wp.boxX + 14}
                y={wp.boxY + 21}
                fill={isReached ? '#C9A24B' : '#C5D1C9'}
                fontSize="11"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {wp.index}
              </text>
              <text
                x={wp.boxX + 36}
                y={wp.boxY + 21.5}
                fill="#F7F1E3"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {wp.label}
              </text>
            </g>
          );
        })}

        {/* Traveling Glow Halo */}
        {!prefersReducedMotion && (
          <motion.circle
            r="14"
            fill="#C9A24B"
            fillOpacity="0.26"
            animate={{ cx: activePoint.x, cy: activePoint.y }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          />
        )}

        {/* Traveling Core Point */}
        <motion.circle
          r="5.5"
          fill="#C9A24B"
          stroke="#F7F1E3"
          strokeWidth="2"
          initial={{ cx: HERO_WAYPOINTS[0].x, cy: HERO_WAYPOINTS[0].y }}
          animate={{ cx: activePoint.x, cy: activePoint.y }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.85, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. HOME LEARNING JOURNEY — CIRCULAR SIX-STEP CYCLE                         */
/* -------------------------------------------------------------------------- */

const CYCLE_NODES = [
  { step: '01', label: 'Assess', x: 260, y: 74, pillX: 204, pillY: 14, pillW: 112 },
  { step: '02', label: 'Learn', x: 352, y: 127, pillX: 382, pillY: 111, pillW: 110 },
  { step: '03', label: 'Practise', x: 352, y: 233, pillX: 382, pillY: 217, pillW: 118 },
  { step: '04', label: 'Build', x: 260, y: 286, pillX: 206, pillY: 316, pillW: 108 },
  { step: '05', label: 'Demonstrate', x: 168, y: 233, pillX: 12, pillY: 217, pillW: 132 },
  { step: '06', label: 'Improve', x: 168, y: 127, pillX: 24, pillY: 111, pillW: 116 },
];

export function LearningCycleDiagram() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % CYCLE_NODES.length);
    }, 2400);
    return () => clearInterval(timer);
  }, [prefersReducedMotion, isPaused]);

  const activeNode = CYCLE_NODES[activeIndex];
  const activeStage = METHODOLOGY_STAGES[activeIndex];

  return (
    <div>
      {/* Desktop & Tablet Circular Cycle + Active Detail Panel */}
      <div
        className="hidden md:grid md:grid-cols-[52fr_48fr] md:items-center gap-6 lg:gap-8"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="relative h-[320px] lg:h-[360px] max-h-[380px] w-full overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-2 shadow-sm shadow-[#0F2E26]/[0.05]">
          <svg
            viewBox="0 0 520 360"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            role="img"
            aria-label="Circular six-step learning cycle: Assess, Learn, Practise, Build, Demonstrate, Improve"
            className="h-full w-full"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Outer subtle guide ring */}
            <circle
              cx="260"
              cy="180"
              r="106"
              stroke="#D3DDD1"
              strokeWidth="2.5"
            />
            <circle
              cx="260"
              cy="180"
              r="106"
              stroke="#C9A24B"
              strokeOpacity="0.45"
              strokeWidth="2.5"
              strokeDasharray="10 8"
            />

            {/* Gently rotating inner ring */}
            <motion.g
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '260px 180px' }}
            >
              <circle
                cx="260"
                cy="180"
                r="66"
                stroke="#1B4D3E"
                strokeOpacity="0.2"
                strokeWidth="1.5"
                strokeDasharray="6 6"
              />
            </motion.g>

            {/* Center Hub */}
            <circle cx="260" cy="180" r="52" fill="#0F2E26" stroke="#C9A24B" strokeWidth="1.75" />
            <text
              x="260"
              y="175"
              textAnchor="middle"
              fill="#DFBA61"
              fontSize="11"
              fontWeight="700"
              fontFamily="JetBrains Mono, monospace"
            >
              6-STAGE
            </text>
            <text
              x="260"
              y="194"
              textAnchor="middle"
              fill="#F7F1E3"
              fontSize="14"
              fontWeight="800"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              CYCLE
            </text>

            {/* Active spoke line */}
            <motion.line
              x1="260"
              y1="180"
              animate={{ x2: activeNode.x, y2: activeNode.y }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
              stroke="#C9A24B"
              strokeWidth="2"
              strokeOpacity="0.65"
            />

            {/* Six Cycle Nodes + Clickable Label Pills */}
            {CYCLE_NODES.map((node, idx) => {
              const isActive = idx === activeIndex;
              const isTerracotta = idx === 4;
              return (
                <g
                  key={node.step}
                  onClick={() => setActiveIndex(idx)}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`Select stage ${node.step} ${node.label}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIndex(idx);
                    }
                  }}
                >
                  {/* Connector line from ring dot to pill */}
                  <line
                    x1={node.x}
                    y1={node.y}
                    x2={node.pillX + node.pillW / 2}
                    y2={node.pillY + 16}
                    stroke={isActive ? '#C9A24B' : '#D3DDD1'}
                    strokeWidth="1.25"
                  />

                  {/* Circle Node on Ring */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isActive ? 14 : 11}
                    fill={isActive ? '#1B4D3E' : '#F7F1E3'}
                    stroke={isActive ? '#C9A24B' : isTerracotta ? '#C8694A' : '#1B4D3E'}
                    strokeWidth={isActive ? 2.5 : 1.75}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={isActive ? '#F7F1E3' : '#14231E'}
                    fontSize="10"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {node.step}
                  </text>

                  {/* Pill Label */}
                  <rect
                    x={node.pillX}
                    y={node.pillY}
                    width={node.pillW}
                    height="32"
                    rx="8"
                    fill={isActive ? '#1B4D3E' : '#F7F1E3'}
                    stroke={isActive ? '#C9A24B' : '#D3DDD1'}
                    strokeWidth={isActive ? 1.75 : 1.25}
                  />
                  <text
                    x={node.pillX + node.pillW / 2}
                    y={node.pillY + 20.5}
                    textAnchor="middle"
                    fill={isActive ? '#F7F1E3' : '#14231E'}
                    fontSize="12.5"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {node.label}
                  </text>
                </g>
              );
            })}

            {/* Orbiting Active Indicator Halo */}
            {!prefersReducedMotion && (
              <motion.circle
                r="19"
                fill="none"
                stroke="#C9A24B"
                strokeWidth="2"
                strokeOpacity="0.55"
                animate={{ cx: activeNode.x, cy: activeNode.y }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </svg>
        </div>

        {/* Active Stage Detail Card */}
        <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-6 lg:p-7 shadow-sm shadow-[#0F2E26]/[0.05]">
          <div className="flex items-center justify-between gap-3">
            <span className="font-mono text-xs font-semibold tabular-nums text-[#A4482B]">
              STAGE {activeStage.step} OF 06
            </span>
            <div className="flex items-center gap-1.5">
              {CYCLE_NODES.map((n, idx) => (
                <button
                  key={n.step}
                  type="button"
                  aria-label={`View stage ${n.label}`}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex ? 'w-5 bg-[#C9A24B]' : 'w-2 bg-[#D3DDD1] hover:bg-[#1B4D3E]/50'
                  }`}
                />
              ))}
            </div>
          </div>

          <h3 className="mt-3 font-display text-xl lg:text-2xl font-bold text-[#14231E]">
            <span className="text-[#8B6718]">{activeStage.step}.</span>{' '}
            <span className="text-[#1B4D3E]">{activeStage.verb}</span>
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#14231E]">{activeStage.title}</p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#4A5A53]">
            {activeStage.summary}
          </p>

          <ul className="mt-4 space-y-2 border-t border-[#E6EBDD] pt-4">
            {activeStage.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm text-[#14231E]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1B4D3E]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-[#E6EBDD] pt-4">
            <span className="text-xs font-medium text-[#4A5A53]">
              Cycle continues into <span className="font-semibold text-[#1B4D3E]">{CYCLE_NODES[(activeIndex + 1) % CYCLE_NODES.length].label}</span>
            </span>
            <Link
              to="/methodology"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1B4D3E] hover:text-[#8B6718] transition-colors"
            >
              Full Methodology
              <ArrowRight className="h-4 w-4 text-[#A4482B]" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Simplified Vertical Connected Flow (< 768px) */}
      <div className="space-y-2.5 md:hidden">
        {METHODOLOGY_STAGES.map((stage, idx) => {
          const isLast = idx === METHODOLOGY_STAGES.length - 1;
          return (
            <div key={stage.step} className="relative flex items-stretch gap-3">
              <div className="flex flex-col items-center">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C9A24B] bg-[#1B4D3E] font-mono text-xs font-bold text-[#F7F1E3]">
                  {stage.step}
                </div>
                {!isLast && <div className="my-1 w-0.5 flex-1 bg-[#C9A24B]/50" aria-hidden="true" />}
              </div>
              <div className="mb-1 flex-1 rounded-xl border border-[#D3DDD1] bg-[#FFFBF0] p-3.5 shadow-xs">
                <p className="font-display text-sm font-bold text-[#14231E]">
                  <span className="text-[#1B4D3E]">{stage.verb}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-[#4A5A53]">{stage.summary}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. ABOUT PAGE — ACADEMIC KNOWLEDGE TO WORKPLACE EXPECTATIONS BRIDGE        */
/* -------------------------------------------------------------------------- */

export function AboutBridgeDiagram() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#0F2E26] shadow-md shadow-[#0F2E26]/10">
      {/* Tablet & Desktop SVG Bridge */}
      <div className="hidden sm:block h-[270px] md:h-[300px] lg:h-[330px] max-h-[380px] w-full">
        <svg
          viewBox="0 0 480 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Bridge diagram connecting Academic Knowledge to Workplace Expectations via Reinvent Career"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Subtle Horizon Grid */}
          <line x1="20" y1="234" x2="460" y2="234" stroke="#F7F1E3" strokeOpacity="0.16" strokeWidth="1.25" />

          {/* Left Pillar — Academic Knowledge */}
          <rect x="24" y="132" width="128" height="102" rx="12" fill="#1B4D3E" stroke="#F7F1E3" strokeOpacity="0.22" />
          <text x="88" y="160" textAnchor="middle" fill="#DFBA61" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            FOUNDATION
          </text>
          <text x="88" y="182" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Academic
          </text>
          <text x="88" y="200" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Knowledge
          </text>
          <text x="88" y="220" textAnchor="middle" fill="#C5D1C9" fontSize="10.5" fontFamily="Manrope, sans-serif">
            Theory &amp; Concepts
          </text>

          {/* Right Pillar — Workplace Expectations */}
          <rect x="328" y="132" width="128" height="102" rx="12" fill="#1B4D3E" stroke="#C9A24B" strokeOpacity="0.65" strokeWidth="1.5" />
          <text x="392" y="160" textAnchor="middle" fill="#E4896A" fontSize="10.5" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            READINESS
          </text>
          <text x="392" y="182" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Workplace
          </text>
          <text x="392" y="200" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Expectations
          </text>
          <text x="392" y="220" textAnchor="middle" fill="#C5D1C9" fontSize="10.5" fontFamily="Manrope, sans-serif">
            Execution &amp; Impact
          </text>

          {/* Bridge Deck */}
          <line x1="152" y1="152" x2="328" y2="152" stroke="#F7F1E3" strokeOpacity="0.35" strokeWidth="2.5" />

          {/* Self-Drawing Bridge Arch */}
          <motion.path
            d="M 152 152 Q 240 46 328 152"
            stroke="#C9A24B"
            strokeWidth="3"
            strokeLinecap="round"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          />

          {/* Vertical Suspension Struts */}
          <line x1="196" y1="112" x2="196" y2="152" stroke="#C9A24B" strokeOpacity="0.45" strokeWidth="1.25" />
          <line x1="240" y1="99" x2="240" y2="152" stroke="#C9A24B" strokeOpacity="0.55" strokeWidth="1.5" />
          <line x1="284" y1="112" x2="284" y2="152" stroke="#C9A24B" strokeOpacity="0.45" strokeWidth="1.25" />

          {/* Center Span Badge */}
          <rect x="160" y="54" width="160" height="32" rx="8" fill="#0F2E26" stroke="#C9A24B" strokeWidth="1.25" />
          <text x="240" y="74" textAnchor="middle" fill="#DFBA61" fontSize="11.5" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Reinvent Career Bridge
          </text>

          {/* Three Capability Anchors along Deck */}
          <g>
            <circle cx="196" cy="152" r="4.5" fill="#C9A24B" />
            <text x="196" y="172" textAnchor="middle" fill="#C5D1C9" fontSize="10" fontWeight="600">Skills</text>

            <circle cx="240" cy="152" r="4.5" fill="#F7F1E3" />
            <text x="240" y="172" textAnchor="middle" fill="#F7F1E3" fontSize="10" fontWeight="600">Practice</text>

            <circle cx="284" cy="152" r="4.5" fill="#E4896A" />
            <text x="284" y="172" textAnchor="middle" fill="#C5D1C9" fontSize="10" fontWeight="600">Projects</text>
          </g>

          {/* Traveling Pulse Along Bridge Deck */}
          {!prefersReducedMotion && (
            <motion.circle
              cy="152"
              r="5.5"
              fill="#C9A24B"
              stroke="#F7F1E3"
              strokeWidth="1.5"
              initial={{ cx: 152 }}
              animate={{ cx: [152, 328, 152] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </svg>
      </div>

      {/* Mobile Vertical Bridge (< 640px) */}
      <div className="p-5 sm:hidden space-y-2.5 text-center">
        <div className="rounded-xl border border-[#F7F1E3]/20 bg-[#1B4D3E] p-3.5">
          <p className="font-mono text-[11px] font-bold text-[#DFBA61]">FOUNDATION</p>
          <p className="font-display text-sm font-bold text-[#F7F1E3]">Academic Knowledge</p>
        </div>
        <div className="flex flex-col items-center gap-1 py-0.5 text-[#C9A24B]">
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
          <span className="rounded-full border border-[#C9A24B]/50 bg-[#0F2E26] px-3 py-1 text-xs font-semibold text-[#DFBA61]">
            Reinvent Career Bridge · Skills · Practice · Projects
          </span>
          <ArrowDown className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="rounded-xl border border-[#C9A24B]/60 bg-[#1B4D3E] p-3.5">
          <p className="font-mono text-[11px] font-bold text-[#E4896A]">READINESS</p>
          <p className="font-display text-sm font-bold text-[#F7F1E3]">Workplace Expectations</p>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. PROGRAMS PAGE — HUB DIAGRAM WITH REINVENT CAREER AT CENTER              */
/* -------------------------------------------------------------------------- */

const HUB_PILLARS = [
  { id: 'technology-digital-skills', num: '01', title: 'Technology &', sub: 'Digital Skills', x: 16, y: 24, lineX: 164, lineY: 84 },
  { id: 'communication-excellence', num: '02', title: 'Communication', sub: 'Excellence', x: 280, y: 24, lineX: 296, lineY: 84 },
  { id: 'leadership-life-skills', num: '03', title: 'Leadership &', sub: 'Life Skills', x: 16, y: 232, lineX: 164, lineY: 236 },
  { id: 'practical-learning', num: '04', title: 'Practical', sub: 'Learning', x: 280, y: 232, lineX: 296, lineY: 236 },
];

interface ProgramsHubDiagramProps {
  selectedId?: string;
  onSelectArea?: (id: string) => void;
}

export function ProgramsHubDiagram({ selectedId = 'all', onSelectArea }: ProgramsHubDiagramProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#D3DDD1] bg-[#0F2E26] shadow-md shadow-[#0F2E26]/10">
      {/* Tablet & Desktop Hub Diagram */}
      <div className="hidden sm:block h-[280px] md:h-[310px] lg:h-[340px] max-h-[380px] w-full">
        <svg
          viewBox="0 0 460 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Reinvent Career hub diagram connecting four learning areas: Technology, Communication, Leadership, and Practical Learning"
          className="h-full w-full"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Connector Lines from Hub Center (230, 160) to 4 Pillars */}
          {HUB_PILLARS.map((p, idx) => {
            const isSelected = selectedId === 'all' || selectedId === p.id;
            return (
              <g key={`conn-${p.id}`}>
                <motion.line
                  x1="230"
                  y1="160"
                  x2={p.lineX}
                  y2={p.lineY}
                  stroke={isSelected ? '#C9A24B' : '#F7F1E3'}
                  strokeOpacity={isSelected ? 0.8 : 0.2}
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  initial={prefersReducedMotion ? false : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.9, delay: idx * 0.12 }}
                />
                {!prefersReducedMotion && isSelected && (
                  <motion.circle
                    r="3.5"
                    fill="#DFBA61"
                    initial={{ cx: 230, cy: 160 }}
                    animate={{ cx: [230, p.lineX], cy: [160, p.lineY] }}
                    transition={{ duration: 2.4, repeat: Infinity, delay: idx * 0.45, ease: 'easeInOut' }}
                  />
                )}
              </g>
            );
          })}

          {/* Rotating Outer Ring around Center Hub */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={{ duration: 38, repeat: Infinity, ease: 'linear' }}
            style={{ transformOrigin: '230px 160px' }}
          >
            <circle cx="230" cy="160" r="64" stroke="#C9A24B" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="8 7" />
          </motion.g>

          {/* Center Hub */}
          <circle
            cx="230"
            cy="160"
            r="52"
            fill="#1B4D3E"
            stroke="#C9A24B"
            strokeWidth="2"
            className={onSelectArea ? 'cursor-pointer' : ''}
            onClick={() => onSelectArea?.('all')}
          />
          <text x="230" y="148" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Reinvent
          </text>
          <text x="230" y="164" textAnchor="middle" fill="#F7F1E3" fontSize="13.5" fontWeight="800" fontFamily="Plus Jakarta Sans, sans-serif">
            Career
          </text>
          <text x="230" y="182" textAnchor="middle" fill="#DFBA61" fontSize="10" fontWeight="700" fontFamily="JetBrains Mono, monospace">
            4 PILLARS
          </text>

          {/* Four Learning Area Nodes */}
          {HUB_PILLARS.map((p) => {
            const isActive = selectedId === p.id;
            const isDimmed = selectedId !== 'all' && !isActive;
            return (
              <g
                key={p.id}
                onClick={() => onSelectArea?.(p.id)}
                className={onSelectArea ? 'cursor-pointer' : ''}
              >
                <rect
                  x={p.x}
                  y={p.y}
                  width="164"
                  height="64"
                  rx="12"
                  fill={isActive ? '#1B4D3E' : '#163B30'}
                  fillOpacity={isDimmed ? 0.55 : 0.96}
                  stroke={isActive ? '#C9A24B' : '#F7F1E3'}
                  strokeOpacity={isActive ? 1 : 0.24}
                  strokeWidth={isActive ? 2 : 1.25}
                />
                <text
                  x={p.x + 14}
                  y={p.y + 24}
                  fill={p.num === '02' ? '#E4896A' : '#DFBA61'}
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {p.num}
                </text>
                <text
                  x={p.x + 38}
                  y={p.y + 25}
                  fill="#F7F1E3"
                  fontSize="12.5"
                  fontWeight="700"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {p.title}
                </text>
                <text
                  x={p.x + 38}
                  y={p.y + 44}
                  fill="#C5D1C9"
                  fontSize="12"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  {p.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Mobile Compact Hub Grid (< 640px) */}
      <div className="p-4 sm:hidden space-y-3">
        <button
          type="button"
          onClick={() => onSelectArea?.('all')}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#C9A24B]/60 bg-[#1B4D3E] py-2.5 px-4 text-center"
        >
          <Compass className="h-4 w-4 text-[#DFBA61]" aria-hidden="true" />
          <span className="font-display text-sm font-bold text-[#F7F1E3]">Reinvent Career Hub</span>
        </button>
        <div className="grid grid-cols-2 gap-2.5">
          {HUB_PILLARS.map((p) => {
            const isActive = selectedId === p.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectArea?.(p.id)}
                className={`rounded-xl border p-3 text-left transition-colors ${
                  isActive
                    ? 'border-[#C9A24B] bg-[#1B4D3E]'
                    : 'border-[#F7F1E3]/20 bg-[#163B30]'
                }`}
              >
                <span className="font-mono text-[11px] font-bold text-[#DFBA61]">{p.num}</span>
                <p className="mt-0.5 font-display text-xs font-bold text-[#F7F1E3] leading-snug">
                  {p.title} {p.sub}
                </p>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. METHODOLOGY PAGE — DISTINCT MINI ILLUSTRATION PER STAGE                 */
/* -------------------------------------------------------------------------- */

export function MethodologyStageIllustration({ step }: { step: string }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="flex h-[112px] w-full items-center justify-center overflow-hidden rounded-xl border border-[#C9A24B]/30 bg-[#0F2E26] px-4 py-2">
      <svg
        viewBox="0 0 220 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-full w-full max-w-[220px]"
      >
        {step === '01' && (
          /* 01 ASSESS: Baseline radar rings & diagnostic scan */
          <g>
            <circle cx="110" cy="48" r="36" stroke="#F7F1E3" strokeOpacity="0.2" strokeDasharray="4 4" />
            <circle cx="110" cy="48" r="24" stroke="#C9A24B" strokeOpacity="0.5" />
            <circle cx="110" cy="48" r="10" fill="#1B4D3E" stroke="#C9A24B" strokeWidth="1.5" />
            <motion.line
              x1="110"
              y1="48"
              x2="142"
              y2="30"
              stroke="#DFBA61"
              strokeWidth="2"
              strokeLinecap="round"
              animate={prefersReducedMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              style={{ transformOrigin: '110px 48px' }}
            />
            <circle cx="88" cy="34" r="3.5" fill="#E4896A" />
            <circle cx="134" cy="60" r="3.5" fill="#C9A24B" />
          </g>
        )}

        {step === '02' && (
          /* 02 LEARN: Sequenced structured modules illuminating in order */
          <g>
            {[0, 1, 2, 3].map((i) => (
              <motion.rect
                key={i}
                x={26 + i * 44}
                y={58 - i * 11}
                width="34"
                height={24 + i * 11}
                rx="5"
                fill="#1B4D3E"
                stroke={i === 3 ? '#C9A24B' : '#F7F1E3'}
                strokeOpacity={i === 3 ? 1 : 0.35}
                strokeWidth="1.5"
                initial={prefersReducedMotion ? false : { opacity: 0.3, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
              />
            ))}
            <motion.path
              d="M 43 46 L 87 35 L 131 24 L 175 13"
              stroke="#DFBA61"
              strokeWidth="2"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.9 }}
            />
          </g>
        )}

        {step === '03' && (
          /* 03 PRACTISE: Continuous repetition loop & rhythm bars */
          <g>
            <motion.path
              d="M 66 48 C 66 26, 98 26, 110 48 C 122 70, 154 70, 154 48 C 154 26, 122 26, 110 48 C 98 70, 66 70, 66 48 Z"
              stroke="#C9A24B"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.1 }}
            />
            <circle cx="66" cy="48" r="5" fill="#F7F1E3" />
            <circle cx="154" cy="48" r="5" fill="#E4896A" />
          </g>
        )}

        {step === '04' && (
          /* 04 BUILD: Interlocking architectural project blocks */
          <g>
            <rect x="50" y="54" width="52" height="24" rx="5" fill="#1B4D3E" stroke="#F7F1E3" strokeOpacity="0.35" />
            <rect x="112" y="54" width="58" height="24" rx="5" fill="#1B4D3E" stroke="#F7F1E3" strokeOpacity="0.35" />
            <motion.rect
              x="74"
              y="22"
              width="72"
              height="24"
              rx="5"
              fill="#C9A24B"
              fillOpacity="0.22"
              stroke="#C9A24B"
              strokeWidth="1.75"
              initial={prefersReducedMotion ? false : { y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.55 }}
            />
            <circle cx="110" cy="34" r="4" fill="#DFBA61" />
          </g>
        )}

        {step === '05' && (
          /* 05 DEMONSTRATE: Stage presenter & clarity signal waves */
          <g>
            <rect x="44" y="22" width="68" height="48" rx="7" fill="#1B4D3E" stroke="#C9A24B" strokeWidth="1.5" />
            <line x1="56" y1="38" x2="100" y2="38" stroke="#DFBA61" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="56" y1="50" x2="88" y2="50" stroke="#F7F1E3" strokeOpacity="0.55" strokeWidth="2" strokeLinecap="round" />
            {[0, 1, 2].map((w) => (
              <motion.path
                key={w}
                d={`M ${132 + w * 14} ${32 - w * 4} Q ${144 + w * 14} 46 ${132 + w * 14} ${60 + w * 4}`}
                stroke={w === 2 ? '#E4896A' : '#C9A24B'}
                strokeWidth="2"
                strokeLinecap="round"
                initial={prefersReducedMotion ? false : { opacity: 0.25 }}
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.8, repeat: Infinity, delay: w * 0.25 }}
              />
            ))}
          </g>
        )}

        {step === '06' && (
          /* 06 IMPROVE: Iterative upward refinement curve */
          <g>
            <line x1="36" y1="76" x2="184" y2="76" stroke="#F7F1E3" strokeOpacity="0.2" />
            <motion.path
              d="M 42 70 C 78 66, 98 44, 128 38 C 148 34, 164 24, 178 18"
              stroke="#C9A24B"
              strokeWidth="2.75"
              strokeLinecap="round"
              initial={prefersReducedMotion ? false : { pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1 }}
            />
            <circle cx="88" cy="56" r="4" fill="#F7F1E3" />
            <circle cx="132" cy="37" r="4" fill="#DFBA61" />
            <circle cx="178" cy="18" r="5" fill="#E4896A" stroke="#F7F1E3" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. CONTACT PAGE — THREE-STEP FLOW (Send Message -> Discuss Goals -> Plan)  */
/* -------------------------------------------------------------------------- */

const CONTACT_STEPS = [
  {
    num: '01',
    title: 'Send Message',
    detail: 'Share your background & goals',
    icon: Mail,
  },
  {
    num: '02',
    title: 'Discuss Goals',
    detail: 'Align on skill priorities',
    icon: MessageSquare,
  },
  {
    num: '03',
    title: 'Plan Next Step',
    detail: 'Start your structured pathway',
    icon: Target,
  },
];

export function ContactFlowDiagram() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % CONTACT_STEPS.length);
    }, 2200);
    return () => clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <div className="rounded-2xl border border-[#D3DDD1] bg-[#FFFBF0] p-4 sm:p-5 shadow-sm shadow-[#0F2E26]/[0.05]">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-3">
        {CONTACT_STEPS.map((item, idx) => {
          const Icon = item.icon;
          const isActive = idx === activeIdx;
          return (
            <div key={item.num} className="contents">
              <motion.div
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { y: isActive ? -2 : 0 }
                }
                transition={{ duration: 0.25 }}
                className={`flex flex-1 items-center gap-3 rounded-xl border p-3.5 transition-colors duration-200 ${
                  isActive
                    ? 'border-[#C9A24B] bg-[#0F2E26] text-[#F7F1E3] shadow-sm'
                    : 'border-[#D3DDD1] bg-[#F7F1E3]/70 text-[#14231E]'
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                    isActive
                      ? 'border-[#C9A24B]/50 bg-[#1B4D3E] text-[#DFBA61]'
                      : 'border-[#1B4D3E]/20 bg-[#E6EBDD] text-[#1B4D3E]'
                  }`}
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-mono text-[11px] font-semibold tabular-nums ${
                      isActive ? 'text-[#DFBA61]' : 'text-[#8B6718]'
                    }`}
                  >
                    STEP {item.num}
                  </p>
                  <p className="font-display text-sm font-bold truncate">
                    {item.title}
                  </p>
                  <p
                    className={`text-xs truncate ${
                      isActive ? 'text-[#C5D1C9]' : 'text-[#4A5A53]'
                    }`}
                  >
                    {item.detail}
                  </p>
                </div>
              </motion.div>

              {idx < CONTACT_STEPS.length - 1 && (
                <div className="flex items-center justify-center text-[#A4482B] shrink-0" aria-hidden="true">
                  <ArrowRight className="hidden md:block h-4 w-4" />
                  <ArrowDown className="md:hidden h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
