"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import careerMilestones from "../json/milestones.json";

gsap.registerPlugin(ScrollTrigger);

interface Milestone {
  age: number;
  careerYear: number;
  title: string;
  status: "Completed" | "In Progress";
  description: string;
}

const MILESTONES: Milestone[] = careerMilestones.map((milestone) => {
  if (milestone.status !== "Completed" && milestone.status !== "In Progress") {
    throw new Error(`Invalid career milestone status: ${milestone.status}`);
  }

  return { ...milestone, status: milestone.status };
});

// Chart layout dimensions (SVG coordinate space)
const VIEW_WIDTH = 1120;
const VIEW_HEIGHT = 480;
const MARGIN = { top: 44, right: 44, bottom: 72, left: 82 };
const PLOT_WIDTH = VIEW_WIDTH - MARGIN.left - MARGIN.right;
const PLOT_HEIGHT = VIEW_HEIGHT - MARGIN.top - MARGIN.bottom;

const X_MIN = 1;
const X_MAX = 30;
const Y_MIN = 0;
const Y_MAX = 16;

const Y_TICKS = [0, 2, 4, 6, 8, 10, 12, 14, 16];
const X_TICKS = Array.from({ length: X_MAX }, (_, i) => i + 1);

function getX(year: number): number {
  return MARGIN.left + ((year - X_MIN) / (X_MAX - X_MIN)) * PLOT_WIDTH;
}

function getY(careerYear: number): number {
  return MARGIN.top + PLOT_HEIGHT - ((careerYear - Y_MIN) / (Y_MAX - Y_MIN)) * PLOT_HEIGHT;
}

// Smooth cubic bezier path through points
function buildSmoothPath(points: { x: number; y: number }[]): string {
  if (points.length === 0) return "";
  if (points.length === 1) return `M ${points[0].x} ${points[0].y}`;

  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const curr = points[i];
    const next = points[i + 1];
    const midX = (curr.x + next.x) / 2;
    d += ` C ${midX} ${curr.y}, ${midX} ${next.y}, ${next.x} ${next.y}`;
  }
  return d;
}

export default function CareerJourney() {
  const sectionRef = useRef<HTMLElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const [activeMilestone, setActiveMilestone] = useState<Milestone | null>(null);

  // Full coordinates for milestones
  const milestonePoints = MILESTONES.map((m) => ({
    ...m,
    x: getX(m.age),
    y: getY(m.careerYear),
  }));

  // Blue progress path from Year 1 -> Age 15 -> ... -> Age 27
  const progressNodes = [
    { x: getX(1), y: getY(0) },
    { x: getX(15), y: getY(1) },
    ...milestonePoints.slice(1).map(({ x, y }) => ({ x, y })),
  ];
  const progressPath = buildSmoothPath(progressNodes);

  // White dashed continuation track from Age 27 -> Age 30
  const lastPoint = milestonePoints[milestonePoints.length - 1];
  const futureEndPoint = { x: getX(30), y: getY(16) };
  const futurePath = buildSmoothPath([lastPoint, futureEndPoint]);

  // Baseline white horizontal progress track (Years 1 to 30)
  const barY = VIEW_HEIGHT - MARGIN.bottom + 42;
  const barStartX = getX(1);
  const barEndX = getX(30);
  const barCurrentX = getX(27);

  // Subtle area fill under the blue progress curve
  const areaPath = `${progressPath} L ${lastPoint.x} ${getY(0)} L ${getX(1)} ${getY(0)} Z`;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".career-header, .career-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 82%",
        },
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
      });

      if (progressPathRef.current) {
        const length = progressPathRef.current.getTotalLength();
        gsap.set(progressPathRef.current, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
        gsap.to(progressPathRef.current, {
          strokeDashoffset: 0,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".career-card",
            start: "top 80%",
          },
        });
      }

      gsap.from(".career-dot-group", {
        opacity: 0,
        duration: 0.45,
        stagger: 0.14,
        delay: 0.25,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".career-card",
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Compute tooltip positioning so it stays inside the SVG viewport
  const getTooltipPosition = (point: { x: number; y: number }) => {
    const boxWidth = 224;
    const boxHeight = 98;
    const offsetY = 22;

    let tx = point.x - boxWidth / 2;
    if (tx < MARGIN.left + 4) tx = MARGIN.left + 4;
    if (tx + boxWidth > VIEW_WIDTH - MARGIN.right - 4) {
      tx = VIEW_WIDTH - MARGIN.right - 4 - boxWidth;
    }

    const showBelow = point.y - boxHeight - offsetY < 8;
    const ty = showBelow ? point.y + offsetY : point.y - boxHeight - offsetY;

    return { tx, ty, boxWidth, boxHeight, showBelow };
  };

  const activePoint = activeMilestone
    ? milestonePoints.find((m) => m.age === activeMilestone.age) ?? null
    : null;

  return (
    <section id="career" ref={sectionRef} className="py-24 text-white relative z-10">
      <div className="container mx-auto px-6">
        <div className="career-header flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold flex items-center gap-4">
              <span className="w-12 h-0.5 bg-blue-500"></span>
              Career Journey
            </h2>
            <p className="text-gray-400 mt-4 max-w-2xl">
              Milestone flowchart tracking career progression across years 1 to 30. Hover over any orange point to view progress details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm text-gray-300">
            <span className="flex items-center gap-2">
              <span className="w-3 h-0.5 bg-white inline-block rounded"></span>
              Chart
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-1 bg-blue-500 inline-block rounded"></span>
              Progress
            </span>
            <span className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-orange-500 inline-block"></span>
              Milestone
            </span>
            <span className="flex items-center gap-2">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-orange-500"></span>
              </span>
              In Progress
            </span>
          </div>
        </div>

        <div className="career-card rounded-2xl bg-zinc-900/90 border border-zinc-800 p-4 md:p-8 backdrop-blur-sm">
          <div className="overflow-x-auto pb-2">
            <svg
              viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
              className="w-full min-w-[840px] h-auto select-none"
              role="img"
              aria-label="Career journey flowchart with Career Year on Y axis and Years 1 to 30 on X axis"
            >
              <defs>
                <linearGradient id="careerAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.02" />
                </linearGradient>
                <linearGradient id="careerBlueGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#2563eb" />
                  <stop offset="100%" stopColor="#60a5fa" />
                </linearGradient>
                <filter id="blueGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="orangeGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Subtle white horizontal grid lines */}
              {Y_TICKS.map((tick) => {
                const y = getY(tick);
                return (
                  <g key={`y-grid-${tick}`}>
                    <line
                      x1={MARGIN.left}
                      y1={y}
                      x2={VIEW_WIDTH - MARGIN.right}
                      y2={y}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth={tick === 0 ? 1.5 : 1}
                      strokeDasharray={tick === 0 ? undefined : "4 6"}
                    />
                    <text
                      x={MARGIN.left - 14}
                      y={y + 4}
                      textAnchor="end"
                      fill="#ffffff"
                      fontSize="12"
                      fontWeight="500"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}

              {/* Subtle vertical grid lines for milestone ages */}
              {milestonePoints.map((pt) => (
                <line
                  key={`v-grid-${pt.age}`}
                  x1={pt.x}
                  y1={MARGIN.top}
                  x2={pt.x}
                  y2={getY(0)}
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1"
                  strokeDasharray="3 6"
                />
              ))}

              {/* Main White Axes */}
              <line
                x1={MARGIN.left}
                y1={MARGIN.top}
                x2={MARGIN.left}
                y2={getY(0)}
                stroke="#ffffff"
                strokeWidth="2"
              />
              <line
                x1={MARGIN.left}
                y1={getY(0)}
                x2={VIEW_WIDTH - MARGIN.right}
                y2={getY(0)}
                stroke="#ffffff"
                strokeWidth="2"
              />

              {/* Axis Arrowheads */}
              <polygon
                points={`${MARGIN.left},${MARGIN.top - 8} ${MARGIN.left - 5},${MARGIN.top + 2} ${MARGIN.left + 5},${MARGIN.top + 2}`}
                fill="#ffffff"
              />
              <polygon
                points={`${VIEW_WIDTH - MARGIN.right + 8},${getY(0)} ${VIEW_WIDTH - MARGIN.right - 2},${getY(0) - 5} ${VIEW_WIDTH - MARGIN.right - 2},${getY(0) + 5}`}
                fill="#ffffff"
              />

              {/* X-axis Ticks & Labels (1 to 30) */}
              {X_TICKS.map((year) => {
                const x = getX(year);
                const isMilestone = MILESTONES.some((m) => m.age === year);
                return (
                  <g key={`x-tick-${year}`}>
                    <line
                      x1={x}
                      y1={getY(0)}
                      x2={x}
                      y2={getY(0) + (isMilestone ? 9 : 5)}
                      stroke={isMilestone ? "#f97316" : "#ffffff"}
                      strokeWidth={isMilestone ? 2 : 1.2}
                    />
                    <text
                      x={x}
                      y={getY(0) + 23}
                      textAnchor="middle"
                      fill={isMilestone ? "#f97316" : "#ffffff"}
                      fontSize="11.5"
                      fontWeight={isMilestone ? "700" : "400"}
                    >
                      {year}
                    </text>
                  </g>
                );
              })}

              {/* Y-axis Title */}
              <text
                x={24}
                y={MARGIN.top + PLOT_HEIGHT / 2}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="14"
                fontWeight="600"
                letterSpacing="0.08em"
                transform={`rotate(-90, 24, ${MARGIN.top + PLOT_HEIGHT / 2})`}
              >
                CAREER YEAR
              </text>

              {/* X-axis Title */}
              <text
                x={MARGIN.left + PLOT_WIDTH / 2}
                y={VIEW_HEIGHT - 6}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="13"
                fontWeight="600"
                letterSpacing="0.08em"
              >
                AGE / YEAR (1 – 30)
              </text>

              {/* Area under Blue Progress Curve */}
              <path d={areaPath} fill="url(#careerAreaGrad)" />

              {/* Future Continuation Line (Age 27 -> 30) in White Dashed */}
              <path
                d={futurePath}
                fill="none"
                stroke="rgba(255,255,255,0.45)"
                strokeWidth="2.5"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />

              {/* Blue Progress Curve */}
              <path
                ref={progressPathRef}
                d={progressPath}
                fill="none"
                stroke="url(#careerBlueGrad)"
                strokeWidth="4.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#blueGlow)"
              />

              {/* Horizontal Progress Bar Track (Years 1 -> 30) */}
              <line
                x1={barStartX}
                y1={barY}
                x2={barEndX}
                y2={barY}
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <line
                x1={barStartX}
                y1={barY}
                x2={barCurrentX}
                y2={barY}
                stroke="#3b82f6"
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#blueGlow)"
              />

              {/* Active Crosshair Guide Lines */}
              {activePoint && (
                <g pointerEvents="none">
                  <line
                    x1={activePoint.x}
                    y1={activePoint.y}
                    x2={activePoint.x}
                    y2={getY(0)}
                    stroke="#f97316"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.85"
                  />
                  <line
                    x1={MARGIN.left}
                    y1={activePoint.y}
                    x2={activePoint.x}
                    y2={activePoint.y}
                    stroke="#f97316"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    opacity="0.85"
                  />
                </g>
              )}

              {/* Orange Milestone Dots */}
              {milestonePoints.map((point) => {
                const isInProgress = point.status === "In Progress";
                const isActive = activeMilestone?.age === point.age;

                return (
                  <g
                    key={point.age}
                    className="career-dot-group cursor-pointer outline-none"
                    tabIndex={0}
                    role="button"
                    aria-label={`Age ${point.age}: ${point.title} (${point.status})`}
                    onMouseEnter={() => setActiveMilestone(point)}
                    onMouseLeave={() => setActiveMilestone(null)}
                    onFocus={() => setActiveMilestone(point)}
                    onBlur={() => setActiveMilestone(null)}
                    onClick={() =>
                      setActiveMilestone((prev) => (prev?.age === point.age ? null : point))
                    }
                  >
                    {/* Animated wave rings around the "In Progress" dot (Age 27) */}
                    {isInProgress && (
                      <g pointerEvents="none">
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r={10}
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="2.5"
                          className="career-wave-ring"
                        />
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r={10}
                          fill="none"
                          stroke="#fb923c"
                          strokeWidth="2"
                          className="career-wave-ring career-wave-delay-1"
                        />
                        <circle
                          cx={point.x}
                          cy={point.y}
                          r={10}
                          fill="none"
                          stroke="#3b82f6"
                          strokeWidth="1.8"
                          className="career-wave-ring career-wave-delay-2"
                        />
                      </g>
                    )}

                    {/* Larger invisible hit area for effortless hovering */}
                    <circle cx={point.x} cy={point.y} r={22} fill="transparent" />

                    {/* Soft hover ring */}
                    {isActive && (
                      <circle
                        cx={point.x}
                        cy={point.y}
                        r={15}
                        fill="rgba(249,115,22,0.22)"
                        stroke="#f97316"
                        strokeWidth="1.5"
                      />
                    )}

                    {/* Outer white contrast ring + Orange milestone dot */}
                    <circle
                      cx={point.x}
                      cy={point.y}
                      r={isActive ? 9.5 : isInProgress ? 8.5 : 7.5}
                      fill="#f97316"
                      stroke="#ffffff"
                      strokeWidth="2.5"
                      filter={isActive || isInProgress ? "url(#orangeGlow)" : undefined}
                      className="transition-all duration-200"
                    />
                  </g>
                );
              })}

              {/* Hover Tooltip rendered inside SVG for exact pointer anchoring */}
              {activePoint &&
                (() => {
                  const { tx, ty, boxWidth, boxHeight } = getTooltipPosition(activePoint);
                  const isInProgress = activePoint.status === "In Progress";

                  return (
                    <g pointerEvents="none" transform={`translate(${tx}, ${ty})`}>
                      <rect
                        width={boxWidth}
                        height={boxHeight}
                        rx="12"
                        fill="#09090b"
                        stroke={isInProgress ? "#3b82f6" : "#f97316"}
                        strokeWidth="1.5"
                        opacity="0.96"
                      />
                      <text x="16" y="25" fill="#fb923c" fontSize="11.5" fontWeight="700">
                        {`AGE ${activePoint.age}  •  CAREER YR ${activePoint.careerYear}`}
                      </text>
                      <text x="16" y="50" fill="#ffffff" fontSize="16" fontWeight="700">
                        {activePoint.title}
                      </text>
                      <rect
                        x="16"
                        y="63"
                        width={isInProgress ? 86 : 78}
                        height="22"
                        rx="11"
                        fill={isInProgress ? "rgba(59,130,246,0.2)" : "rgba(249,115,22,0.18)"}
                        stroke={isInProgress ? "#3b82f6" : "#f97316"}
                        strokeWidth="1"
                      />
                      <text
                        x={16 + (isInProgress ? 43 : 39)}
                        y="78"
                        textAnchor="middle"
                        fill={isInProgress ? "#93c5fd" : "#fdba74"}
                        fontSize="11"
                        fontWeight="600"
                      >
                        {activePoint.status}
                      </text>
                    </g>
                  );
                })()}
            </svg>
          </div>

          {/* Interactive milestone selector pills for quick inspection & mobile usability */}
          <div className="mt-6 pt-6 border-t border-zinc-800 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {MILESTONES.map((milestone) => {
              const isSelected = activeMilestone?.age === milestone.age;
              const isInProgress = milestone.status === "In Progress";

              return (
                <button
                  key={milestone.age}
                  type="button"
                  onMouseEnter={() => setActiveMilestone(milestone)}
                  onMouseLeave={() => setActiveMilestone(null)}
                  onFocus={() => setActiveMilestone(milestone)}
                  onBlur={() => setActiveMilestone(null)}
                  onClick={() =>
                    setActiveMilestone((prev) => (prev?.age === milestone.age ? null : milestone))
                  }
                  className={`text-left rounded-xl p-3 border transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? "bg-blue-500/15 border-blue-500"
                      : "bg-zinc-950/60 border-zinc-800 hover:border-orange-500/70"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-orange-400">
                      Age {milestone.age}
                    </span>
                    {isInProgress && (
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-semibold text-white leading-tight">
                    {milestone.title}
                  </div>
                  <div className="text-[11px] text-gray-400 mt-1">
                    {milestone.status}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
