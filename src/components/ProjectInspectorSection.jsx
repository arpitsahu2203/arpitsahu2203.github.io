import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Container,
  ExternalLink,
  GitBranch,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { projects } from "../data/projects";

const LAYER_STYLES = {
  client: {
    bg: "var(--bg-surface)",
    border: "var(--border-strong)",
    text: "var(--text-primary)",
  },
  security: {
    bg: "var(--badge-sec-bg)",
    border: "var(--badge-sec-border)",
    text: "var(--badge-sec-text)",
  },
  api: {
    bg: "var(--badge-api-bg)",
    border: "var(--badge-api-border)",
    text: "var(--badge-api-text)",
  },
  data: {
    bg: "var(--badge-data-bg)",
    border: "var(--badge-data-border)",
    text: "var(--badge-data-text)",
  },
  ai: {
    bg: "var(--badge-ai-bg)",
    border: "var(--badge-ai-border)",
    text: "var(--badge-ai-text)",
  },
};

function ProjectInspectorCard({ project, defaultTab }) {
  const [activeTab, setActiveTab] = useState(defaultTab);
  const overviewTabId = `${project.id}-tab-overview`;
  const archTabId = `${project.id}-tab-arch`;
  const panelId = `${project.id}-panel`;

  const handleTabKeyDown = (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      setActiveTab((prev) =>
        prev === "overview" ? "architecture" : "overview",
      );
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 shadow-lg transition-colors duration-200 hover:border-[var(--accent-teal)]/55 hover:shadow-xl sm:p-6"
    >
      {/* Card Header + Segmented Toggle */}
      <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[var(--border-subtle)] pb-4">
        <div>
          <span className="font-mono text-xs text-[var(--accent-teal)]">
            {project.index} // SYSTEM
          </span>
          <h3 className="mt-1 font-display text-xl font-bold text-[var(--text-primary)] sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-0.5 text-sm text-[var(--text-muted)]">
            {project.subtitle}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={`${project.title} view mode`}
          onKeyDown={handleTabKeyDown}
          className="inline-flex rounded-lg border border-[var(--border-strong)] bg-[var(--bg-well)] p-1"
        >
          {[
            { id: "overview", label: "Overview", tabId: overviewTabId },
            { id: "architecture", label: "Under the Hood", tabId: archTabId },
          ].map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={tab.tabId}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={panelId}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[32px] rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors ${
                  isSelected
                    ? "text-[var(--accent-teal-ink)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId={`${project.id}-tab-pill`}
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-md bg-[var(--accent-teal)]"
                    aria-hidden="true"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Animated Tab Panel */}
      <div
        id={panelId}
        role="tabpanel"
        aria-labelledby={
          activeTab === "overview" ? overviewTabId : archTabId
        }
        className="mt-4 flex-1"
      >
        <AnimatePresence mode="wait">
          {activeTab === "overview" ? (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {project.description}
              </p>

              <ul className="space-y-2 text-sm">
                {project.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-teal)]"
                    />
                    <span className="leading-relaxed text-[var(--text-muted)]">
                      {bullet}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ) : (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="space-y-4"
            >
              {/* Dual-Pipeline System Architecture Well */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <Layers
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[var(--accent-teal)]"
                    />
                    Repo-Verified Topology
                  </span>
                  <span className="text-[var(--accent-amber)]">
                    {project.architecture.summaryBadge}
                  </span>
                </div>

                <div className="mt-3 space-y-3">
                  {project.architecture.pipelines.map((pipeline) => (
                    <div
                      key={pipeline.name}
                      className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code-row)] p-2.5"
                    >
                      <div className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        {pipeline.name}
                      </div>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {pipeline.nodes.map((node, i) => {
                          const layerStyle = LAYER_STYLES[node.layer];
                          return (
                            <div
                              key={node.label}
                              className="flex items-center gap-1.5"
                            >
                              <motion.div
                                initial={{ opacity: 0, scale: 0.96 }}
                                animate={{ opacity: 1, scale: 1 }}
                                whileHover={{ y: -1.5 }}
                                transition={{ delay: i * 0.04, duration: 0.18 }}
                                style={{
                                  backgroundColor: layerStyle.bg,
                                  borderColor: layerStyle.border,
                                  color: layerStyle.text,
                                }}
                                className="rounded-md border px-2 py-1 transition-shadow hover:shadow-sm"
                              >
                                <div className="font-mono text-[11px] font-semibold leading-tight">
                                  {node.label}
                                </div>
                                <div className="mt-0.5 text-[10px] opacity-85">
                                  {node.sublabel}
                                </div>
                              </motion.div>
                              {i < pipeline.nodes.length - 1 && (
                                <ArrowRight
                                  aria-hidden="true"
                                  className="h-3 w-3 shrink-0 text-[var(--text-muted)]"
                                />
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* API Endpoints */}
              <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-3.5">
                <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Key Endpoints &amp; Contracts
                </div>
                <ul className="mt-2.5 space-y-2">
                  {project.architecture.endpoints.map((ep) => (
                    <li
                      key={ep.path}
                      className="flex flex-col gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-code-row)] px-3 py-2.5 transition-all duration-150 hover:translate-x-0.5 hover:border-[var(--accent-teal)]/45"
                    >
                      <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                        <span
                          style={{
                            backgroundColor:
                              ep.method === "GET"
                                ? "var(--badge-api-bg)"
                                : "var(--badge-data-bg)",
                            color:
                              ep.method === "GET"
                                ? "var(--badge-api-text)"
                                : "var(--badge-data-text)",
                          }}
                          className="rounded px-1.5 py-0.5 text-[10px] font-bold"
                        >
                          {ep.method}
                        </span>
                        <code className="break-all text-[var(--text-primary)]">
                          {ep.path}
                        </code>
                      </div>
                      <span className="text-xs leading-relaxed text-[var(--text-muted)]">
                        {ep.purpose}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Entities, Security & Infra */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-3">
                  <div className="font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    JPA Entities
                  </div>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {project.architecture.entities.map((entity) => (
                      <span
                        key={entity}
                        style={{
                          backgroundColor: "var(--badge-sec-bg)",
                          borderColor: "var(--badge-sec-border)",
                          color: "var(--badge-sec-text)",
                        }}
                        className="rounded border px-2 py-0.5 font-mono text-[11px]"
                      >
                        {entity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-3">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                    <ShieldCheck
                      aria-hidden="true"
                      className="h-3.5 w-3.5 text-[var(--accent-amber)]"
                    />
                    Security &amp; Auth
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {project.architecture.securityNotes}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] px-3 py-2.5 text-xs text-[var(--text-muted)]">
                <Container
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-blue)]"
                />
                <span>{project.architecture.infraNotes}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Card Footer: Stack Pills + GitHub / Live Links */}
      <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-well)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-well)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--accent-teal)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-teal)] active:scale-[0.98]"
              >
                <GitBranch
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-rotate-6"
                />
                <span>GitHub Repo</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex min-h-[36px] items-center gap-1.5 rounded-md bg-[var(--accent-teal)] px-3 py-1.5 font-mono text-xs font-semibold text-[var(--accent-teal-ink)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[var(--accent-teal-hover)] active:scale-[0.98]"
              >
                <ExternalLink
                  aria-hidden="true"
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span>Live Deployment</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  );
}

export function ProjectInspectorSection() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-teal)]">
            01 // FEATURED SYSTEMS
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Projects
          </h2>
        </div>
        <p className="max-w-md text-sm text-[var(--text-muted)]">
          Toggle{" "}
          <strong className="text-[var(--text-primary)]">Under the Hood</strong>{" "}
          to inspect the dual-pipeline Spring Boot topology, REST contracts, and
          entities verified from GitHub.
        </p>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <ProjectInspectorCard
            key={project.id}
            project={project}
            defaultTab={index === 0 ? "architecture" : "overview"}
          />
        ))}
      </div>
    </section>
  );
}
