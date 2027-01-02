import { useState } from "react";
import { WaveRule } from "@/components/organic/EditorialAccents";
import { RevealOnScroll } from "@/components/organic/OrganicShapes";
import { APPROACH_STEPS } from "@/data/evolveu-content";
import { cn } from "@/lib/utils";

const FLAG_COLORS = ["#35A9AD", "#A65D3B", "#8BCB43", "#35A9AD", "#8BCB43"] as const;

interface MilestonePlacement {
  poleX: number;
  poleY: number;
  flagScale: number;
  textClassName: string;
}

// Coordinates aligned to the 1200x720 continuous perspective S-road
const DESKTOP_PLACEMENTS: MilestonePlacement[] = [
  {
    poleX: 145,
    poleY: 618,
    flagScale: 1.15,
    textClassName: "left-[21%] top-[73%] max-w-[240px] lg:max-w-[270px]",
  },
  {
    poleX: 935,
    poleY: 495,
    flagScale: 0.92,
    textClassName: "right-[26%] top-[56%] max-w-[235px] text-right lg:max-w-[265px]",
  },
  {
    poleX: 468,
    poleY: 365,
    flagScale: 0.72,
    textClassName: "right-[64%] top-[40%] max-w-[225px] text-right lg:max-w-[255px]",
  },
  {
    poleX: 730,
    poleY: 285,
    flagScale: 0.58,
    textClassName: "left-[66%] top-[31%] max-w-[225px] lg:max-w-[255px]",
  },
  {
    poleX: 604,
    poleY: 206,
    flagScale: 0.46,
    textClassName: "left-1/2 top-[3%] -translate-x-1/2 max-w-[270px] text-center lg:max-w-[310px]",
  },
];

function MilestoneFlagIcon({ color, className }: { color: string; className?: string }) {
  return (
    <svg viewBox="0 0 64 76" fill="none" className={className} aria-hidden="true">
      <ellipse cx="14" cy="71" rx="11" ry="3" fill="#244B48" opacity="0.14" />
      <line x1="14" y1="6" x2="14" y2="71" stroke="#244B48" strokeWidth="3" strokeLinecap="round" />
      <path d="M15.5,11 L58,11 L47,25 L58,39 L15.5,39 Z" fill={color} />
    </svg>
  );
}

const ROAD_PATH = `
  M -40,720
  C 20,582 180,548 510,542
  C 820,536 965,504 948,465
  C 932,426 430,422 412,366
  C 396,318 745,320 732,284
  C 720,250 584,240 596,206
  L 614,206
  C 608,233 756,247 770,286
  C 786,330 474,332 492,366
  C 510,402 1022,405 1036,470
  C 1052,545 850,600 520,608
  C 280,614 225,656 240,720
  Z
`;

export function ApproachWindingRoad() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const desktopSteps = APPROACH_STEPS.toReversed();

  return (
    <div className="mx-auto w-full max-w-[1600px] px-[1.4cm]">
      <RevealOnScroll>
        <div className="max-w-2xl">
          <p className="font-hand text-3xl text-terracotta sm:text-4xl">Our Approach</p>
          <h2 className="mt-1 font-serif text-3xl font-normal text-forest sm:text-4xl">
            A journey that evolves with you.
          </h2>
          <WaveRule className="mt-4" />
        </div>
      </RevealOnScroll>

      {/* DESKTOP & TABLET: Continuous Perspective S-Road */}
      <div className="relative mt-6 hidden md:block">
        <div className="relative mx-auto aspect-[1200/720] w-full max-w-[1260px]">
          <svg
            viewBox="0 0 1200 720"
            fill="none"
            className="h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="evolveu-road-grad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#B6DCDB" />
                <stop offset="50%" stopColor="#CCE7E6" />
                <stop offset="100%" stopColor="#E4F2F1" />
              </linearGradient>
              <linearGradient id="evolveu-horizon-mist" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FAF9F4" stopOpacity="0" />
                <stop offset="35%" stopColor="#EAF6F3" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#FAF9F4" stopOpacity="0" />
              </linearGradient>
              <radialGradient id="evolveu-pole-shadow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#244B48" stopOpacity="0.26" />
                <stop offset="100%" stopColor="#244B48" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Subtle soft-mint horizon band behind the upper curves */}
            <rect x="-120" y="185" width="1440" height="280" fill="url(#evolveu-horizon-mist)" />

            {/* Soft ground depth shadow under the road */}
            <path d={ROAD_PATH} transform="translate(0, 8)" fill="#244B48" opacity="0.05" />

            {/* Main seamless perspective S-road with crisp subtle edge */}
            <path
              d={ROAD_PATH}
              fill="url(#evolveu-road-grad)"
              stroke="#9AC9C8"
              strokeWidth="1.5"
              strokeOpacity="0.45"
            />

            {/* Delicate dashed center line guiding the eye along the journey */}
            <path
              d="M 105,720 C 125,605 240,582 515,576 C 835,568 1005,532 990,468 C 974,412 465,414 452,366 C 438,325 765,326 750,284 C 736,246 596,238 605,206"
              stroke="#FAF9F4"
              strokeWidth="3"
              strokeOpacity="0.7"
              strokeDasharray="10 14"
              strokeLinecap="round"
            />

            {/* Five Milestone Flag Markers along the road curves */}
            {DESKTOP_PLACEMENTS.map((p, idx) => {
              const color = FLAG_COLORS[idx] ?? "#35A9AD";
              const isHovered = hoveredIdx === idx;
              const scale = p.flagScale * (isHovered ? 1.08 : 1);
              const w = 68 * scale;
              const h = 84 * scale;
              const x = p.poleX - 15 * scale;
              const y = p.poleY - h + 6 * scale;
              return (
                <g
                  key={desktopSteps[idx]?.number ?? idx}
                  transform={`translate(${x}, ${y})`}
                  className="transition-transform duration-300"
                >
                  <ellipse
                    cx={15 * scale}
                    cy={h - 5 * scale}
                    rx={18 * scale}
                    ry={5 * scale}
                    fill="url(#evolveu-pole-shadow)"
                  />
                  <line
                    x1={15 * scale}
                    y1={4 * scale}
                    x2={15 * scale}
                    y2={h - 5 * scale}
                    stroke="#244B48"
                    strokeWidth={Math.max(2, 3.6 * scale)}
                    strokeLinecap="round"
                  />
                  <circle cx={15 * scale} cy={3.5 * scale} r={2.2 * scale} fill="#244B48" />
                  <path
                    d={`M ${16.5 * scale},${9 * scale} L ${w},${9 * scale} L ${w - 13 * scale},${26 * scale} L ${w},${43 * scale} L ${16.5 * scale},${43 * scale} Z`}
                    fill={color}
                  />
                  {/* Subtle top highlight on flag ribbon */}
                  <path
                    d={`M ${16.5 * scale},${9 * scale} L ${w},${9 * scale} L ${w - 4 * scale},${14 * scale} L ${16.5 * scale},${14 * scale} Z`}
                    fill="#FFFFFF"
                    opacity="0.16"
                  />
                </g>
              );
            })}
          </svg>

          {/* Alternating Milestone Headings & Descriptions (01 at top -> 05 at bottom) */}
          {desktopSteps.map((step, idx) => {
            const p = DESKTOP_PLACEMENTS[idx];
            if (!p) return null;
            const color = FLAG_COLORS[idx] ?? "#35A9AD";
            return (
              <div
                key={step.number}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={cn("absolute z-10 cursor-default", p.textClassName)}
              >
                <RevealOnScroll delayMs={(desktopSteps.length - 1 - idx) * 90}>
                  <p
                    className="font-sans text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color }}
                  >
                    Step {step.number}
                  </p>
                  <h3 className="mt-0.5 font-serif text-xl font-normal text-forest transition-colors duration-200 lg:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate lg:text-sm">
                    {step.description}
                  </p>
                </RevealOnScroll>
              </div>
            );
          })}
        </div>
      </div>

      {/* MOBILE: Vertical Winding Journey */}
      <div className="relative mt-12 md:hidden">
        <svg
          aria-hidden="true"
          viewBox="0 0 80 800"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-4 top-2 h-[calc(100%-2rem)] w-12"
        >
          <path
            d="M40,0 C72,110 8,210 40,320 C72,430 8,540 40,650 C62,720 32,760 40,800"
            stroke="#C6E4E3"
            strokeWidth="22"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M40,0 C72,110 8,210 40,320 C72,430 8,540 40,650 C62,720 32,760 40,800"
            stroke="#FAF9F4"
            strokeWidth="2"
            strokeOpacity="0.7"
            strokeDasharray="6 8"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        <div className="relative z-10 space-y-10 pl-16">
          {APPROACH_STEPS.map((step, idx) => {
            const color = FLAG_COLORS[idx] ?? "#35A9AD";
            return (
              <RevealOnScroll key={step.number} delayMs={idx * 80}>
                <div className="relative">
                  <MilestoneFlagIcon
                    color={color}
                    className="absolute -left-14 top-0 h-12 w-10"
                  />
                  <p
                    className="font-sans text-xs font-semibold uppercase tracking-[0.16em]"
                    style={{ color }}
                  >
                    {step.number} &ndash; {step.title}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl font-normal text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate">{step.description}</p>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </div>
  );
}
