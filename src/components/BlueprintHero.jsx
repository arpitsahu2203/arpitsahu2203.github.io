import { useId, useRef, useState } from "react";
import { motion } from "motion/react";
import { ArrowRight, Pause, Play, ScanEye, Mail, FileDown } from "lucide-react";
import blueprintCutout from "../assets/arpit-blueprint-cutout.png";
import { profile } from "../data/profile";

const NODE_STYLE_BY_CATEGORY = {
  security: {
    borderVar: "var(--badge-sec-border)",
    badgeBg: "var(--badge-sec-bg)",
    badgeText: "var(--badge-sec-text)",
    dotColor: "var(--accent-amber)",
  },
  api: {
    borderVar: "var(--badge-api-border)",
    badgeBg: "var(--badge-api-bg)",
    badgeText: "var(--badge-api-text)",
    dotColor: "var(--accent-teal)",
  },
  data: {
    borderVar: "var(--badge-data-border)",
    badgeBg: "var(--badge-data-bg)",
    badgeText: "var(--badge-data-text)",
    dotColor: "var(--accent-blue)",
  },
  ai: {
    borderVar: "var(--badge-ai-border)",
    badgeBg: "var(--badge-ai-bg)",
    badgeText: "var(--badge-ai-text)",
    dotColor: "var(--accent-violet)",
  },
  dsa: {
    borderVar: "var(--badge-api-border)",
    badgeBg: "var(--badge-api-bg)",
    badgeText: "var(--badge-api-text)",
    dotColor: "var(--accent-teal)",
  },
};

export function BlueprintHero() {
  const uid = useId().replace(/:/g, "");
  const canvasRef = useRef(null);

  const [selectedNodeId, setSelectedNodeId] = useState("api");
  const [xrayFull, setXrayFull] = useState(false);
  const [tracesPaused, setTracesPaused] = useState(false);
  const [pointer, setPointer] = useState(null);

  const activeNode =
    profile.blueprintNodes.find((n) => n.id === selectedNodeId) ??
    profile.blueprintNodes[0];

  const activeStyle = NODE_STYLE_BY_CATEGORY[activeNode.category];

  const handlePointerMove = (e) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 460;
    const y = ((e.clientY - rect.top) / rect.height) * 420;
    setPointer({ x, y });
  };

  return (
    <section
      id="profile"
      tabIndex={-1}
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pb-24 lg:pt-20"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left column: Engineering identity */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="inline-flex items-center gap-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1 font-mono text-xs tracking-wider text-[var(--accent-teal)]">
            [ {profile.eyebrow} ]
          </p>

          <h1
            id="main-content"
            tabIndex={-1}
            className="mt-5 font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]"
          >
            {profile.name}
          </h1>

          <p className="mt-3 text-lg font-medium text-[var(--accent-teal)] sm:text-xl">
            {profile.headline}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--text-muted)]">
            {profile.summary}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-teal-ink)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-teal-hover)] hover:shadow-md active:scale-[0.98]"
            >
              <span>Inspect Systems</span>
              <ArrowRight
                aria-hidden="true"
                className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
              />
            </a>

            {profile.hasResumePdf && (
              <a
                href={profile.resumePath}
                download="Arpit_Sahu_Resume.pdf"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)] active:scale-[0.98]"
              >
                <FileDown
                  aria-hidden="true"
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-y-0.5"
                />
                <span>Resume</span>
              </a>
            )}

            <a
              href="#contact"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-medium text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)] active:scale-[0.98]"
            >
              <Mail aria-hidden="true" className="h-4 w-4" />
              <span>Contact</span>
            </a>
          </div>

          {/* Verified quick metrics from final resume */}
          <dl className="mt-9 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-6">
            {profile.quickStats.map((stat) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 transition-colors hover:border-[var(--accent-teal)]/45"
              >
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  {stat.label}
                </dt>
                <dd className="mt-1 font-display text-lg font-bold text-[var(--text-primary)] sm:text-xl">
                  {stat.value}
                </dd>
                <dd className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {stat.detail}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>

        {/* Right column: Non-Identifiable Solid Blueprint Silhouette + X-Ray Overlay */}
        <motion.div
          className="lg:col-span-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-3 shadow-xl sm:p-4">
            {/* Blueprint panel toolbar */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-2.5">
              <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-full bg-[var(--accent-teal)]"
                />
                <span>SYSTEM_BLUEPRINT // X-RAY</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  aria-pressed={xrayFull}
                  onClick={() => setXrayFull((prev) => !prev)}
                  className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                    xrayFull
                      ? "border-[var(--accent-teal)] bg-[var(--bg-pill-active)] text-[var(--accent-teal)]"
                      : "border-[var(--border-strong)] bg-[var(--bg-well)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <ScanEye aria-hidden="true" className="h-3.5 w-3.5" />
                  <span>{xrayFull ? "Full X-Ray: ON" : "X-Ray Mode"}</span>
                </button>

                <button
                  type="button"
                  aria-label={
                    tracesPaused
                      ? "Play blueprint trace animation"
                      : "Pause blueprint trace animation"
                  }
                  onClick={() => setTracesPaused((prev) => !prev)}
                  className="inline-flex min-h-[32px] min-w-[32px] items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--bg-well)] px-2 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                >
                  {tracesPaused ? (
                    <Play aria-hidden="true" className="h-3.5 w-3.5" />
                  ) : (
                    <Pause aria-hidden="true" className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            {/* Interactive SVG Silhouette + X-Ray Overlay */}
            <div
              ref={canvasRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setPointer(null)}
              className="relative overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)]"
            >
              <svg
                viewBox="0 0 460 420"
                className="block h-auto w-full select-none"
                aria-hidden="true"
              >
                <defs>
                  {/* X-ray reveal clip: full X-ray, pointer lens, or right-half split */}
                  <clipPath id={`${uid}-xray-clip`}>
                    {xrayFull ? (
                      <rect x="0" y="0" width="460" height="420" />
                    ) : pointer ? (
                      <circle cx={pointer.x} cy={pointer.y} r="128" />
                    ) : (
                      <rect x="170" y="0" width="290" height="420" />
                    )}
                  </clipPath>
                </defs>

                {/* Soft ambient halo behind silhouette */}
                <circle
                  cx="170"
                  cy="205"
                  r="148"
                  fill="var(--ambient-glow-1)"
                />

                {/* Minimal corner calibration marks */}
                <g stroke="var(--accent-teal)" strokeOpacity="0.28" strokeWidth="1">
                  <line x1="22" y1="36" x2="36" y2="36" />
                  <line x1="29" y1="29" x2="29" y2="43" />
                  <line x1="422" y1="382" x2="436" y2="382" />
                  <line x1="429" y1="375" x2="429" y2="389" />
                </g>

                {/* Solid non-identifiable Blueprint silhouette */}
                <image
                  href={blueprintCutout}
                  x="-26"
                  y="62"
                  width="392"
                  height="358"
                  preserveAspectRatio="xMidYMax meet"
                />

                {/* Architectural X-Ray wireframe revealed over right side / pointer lens */}
                <g clipPath={`url(#${uid}-xray-clip)`}>
                  <g
                    fill="none"
                    stroke="var(--accent-teal)"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  >
                    <circle cx="170" cy="176" r="50" strokeDasharray="3 3" />
                    <circle cx="170" cy="176" r="26" />
                    <path d="M 122 176 H 218 M 170 128 V 224" />
                    <path d="M 170 226 V 298 L 210 332 V 402" />
                    <path d="M 142 262 H 208 L 238 290" />
                    <rect x="148" y="328" width="44" height="28" rx="4" />
                  </g>
                </g>

                {/* Animated Blueprint Connector Traces from Silhouette to Architecture Nodes */}
                <g fill="none">
                  {profile.blueprintNodes.map((node, index) => {
                    const isSelected = node.id === selectedNodeId;
                    const startX =
                      index === 0
                        ? 228
                        : index === 1
                          ? 234
                          : index === 2
                            ? 226
                            : index === 3
                              ? 236
                              : 244;
                    const startY =
                      index === 0
                        ? 104
                        : index === 1
                          ? 146
                          : index === 2
                            ? 194
                            : index === 3
                              ? 262
                              : 344;
                    const midX = node.x - 42;
                    const d = `M ${startX} ${startY} L ${midX} ${startY} L ${midX} ${node.y} L ${node.x - 16} ${node.y}`;

                    return (
                      <g key={node.id}>
                        <path
                          d={d}
                          stroke={
                            isSelected
                              ? "var(--accent-teal)"
                              : "var(--border-strong)"
                          }
                          strokeWidth={isSelected ? "1.8" : "1.2"}
                        />
                        <path
                          d={d}
                          stroke="var(--accent-teal)"
                          strokeOpacity={isSelected ? "0.95" : "0.45"}
                          strokeWidth="1.5"
                          strokeDasharray="6 8"
                          className={`blueprint-trace-animated ${
                            tracesPaused ? "blueprint-trace-paused" : ""
                          }`}
                        />
                        <circle
                          cx={startX}
                          cy={startY}
                          r={isSelected ? "3.5" : "2.5"}
                          fill={
                            isSelected
                              ? "var(--accent-amber)"
                              : "var(--accent-teal)"
                          }
                        />
                      </g>
                    );
                  })}
                </g>
              </svg>

              {/* Accessible Interactive Node Buttons */}
              <div className="pointer-events-none absolute inset-0">
                {profile.blueprintNodes.map((node) => {
                  const isSelected = node.id === selectedNodeId;
                  const style = NODE_STYLE_BY_CATEGORY[node.category];
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setSelectedNodeId(node.id)}
                      onMouseEnter={() => setSelectedNodeId(node.id)}
                      aria-pressed={isSelected}
                      style={{
                        left: `${(node.x / 460) * 100}%`,
                        top: `${(node.y / 420) * 100}%`,
                        backgroundColor: isSelected
                          ? "var(--node-card-selected-bg)"
                          : "var(--node-card-bg)",
                        borderColor: isSelected
                          ? style.borderVar
                          : "var(--border-strong)",
                      }}
                      className={`pointer-events-auto absolute -translate-x-1/4 -translate-y-1/2 rounded-md border px-2 py-1 font-mono text-[10px] font-medium shadow-md transition-all sm:px-2.5 sm:text-xs ${
                        isSelected
                          ? "text-[var(--text-primary)] ring-1 ring-[var(--accent-teal)]/50"
                          : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: style.dotColor }}
                          className="h-1.5 w-1.5 rounded-full"
                        />
                        {node.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Blueprint Node Readout */}
            <div className="mt-3 flex flex-col justify-between gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3.5 py-2.5 sm:flex-row sm:items-center">
              <div className="min-w-0">
                <span
                  style={{
                    backgroundColor: activeStyle.badgeBg,
                    color: activeStyle.badgeText,
                  }}
                  className="inline-block rounded px-1.5 py-0.5 font-mono text-[11px] font-medium"
                >
                  {activeNode.label}
                </span>
                <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                  {activeNode.summary}
                </p>
              </div>
              <a
                href={activeNode.targetSection}
                className="inline-flex min-h-[32px] shrink-0 items-center gap-1 font-mono text-xs font-medium text-[var(--accent-teal)] hover:underline"
              >
                <span>Jump</span>
                <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
