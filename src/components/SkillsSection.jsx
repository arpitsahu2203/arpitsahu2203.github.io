import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Layout,
  Server,
  Shield,
  Sparkles,
  Wrench,
} from "lucide-react";
import { skillGroups } from "../data/skills";

const CATEGORY_ICONS = {
  LANG: Code2,
  CORE: Server,
  DATA: Database,
  AUTH: Shield,
  UI: Layout,
  OPS: Wrench,
  CS: Cpu,
};

export function SkillsSection() {
  const [selectedTag, setSelectedTag] = useState("ALL");
  const [selectedSkill, setSelectedSkill] = useState(() => ({
    groupTag: skillGroups[1].tag,
    groupTitle: skillGroups[1].title,
    skill: skillGroups[1].items[0],
  }));

  const visibleGroups =
    selectedTag === "ALL"
      ? skillGroups
      : skillGroups.filter((group) => group.tag === selectedTag);

  const handleSelectTag = (tag) => {
    setSelectedTag(tag);
    if (tag !== "ALL") {
      const targetGroup = skillGroups.find((g) => g.tag === tag);
      if (targetGroup && targetGroup.items.length > 0) {
        setSelectedSkill({
          groupTag: targetGroup.tag,
          groupTitle: targetGroup.title,
          skill: targetGroup.items[0],
        });
      }
    }
  };

  return (
    <section
      id="skills"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-6 md:flex-row md:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-teal)]">
            02 // TECHNICAL STACK
          </p>
          <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Skills &amp; Stack
          </h2>
          <p className="mt-1.5 text-sm text-[var(--text-muted)]">
            Click any technology badge below to inspect its role across my
            projects.
          </p>
        </div>

        {/* Category Filter Chips */}
        <div
          role="group"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-1.5"
        >
          <button
            type="button"
            aria-pressed={selectedTag === "ALL"}
            onClick={() => handleSelectTag("ALL")}
            className={`min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
              selectedTag === "ALL"
                ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] font-semibold text-[var(--accent-teal-ink)]"
                : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
            }`}
          >
            ALL
          </button>
          {skillGroups.map((group) => (
            <button
              key={group.id}
              type="button"
              aria-pressed={selectedTag === group.tag}
              onClick={() => handleSelectTag(group.tag)}
              className={`min-h-[34px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                selectedTag === group.tag
                  ? "border-[var(--accent-teal)] bg-[var(--accent-teal)] font-semibold text-[var(--accent-teal-ink)]"
                  : "border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-muted)] hover:text-[var(--text-primary)]"
              }`}
            >
              {group.tag}
            </button>
          ))}
        </div>
      </div>

      {/* Live Stack Inspector Console Card */}
      <div className="mt-6 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-4 shadow-md sm:p-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedSkill.skill.name}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.16 }}
            className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center"
          >
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-teal)]">
                  <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
                  STACK_INSPECTOR
                </span>
                <span
                  style={{
                    backgroundColor: "var(--badge-sec-bg)",
                    color: "var(--badge-sec-text)",
                    borderColor: "var(--badge-sec-border)",
                  }}
                  className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold"
                >
                  {selectedSkill.groupTag} · {selectedSkill.groupTitle}
                </span>
              </div>

              <h3 className="mt-2 font-display text-xl font-bold text-[var(--text-primary)]">
                {selectedSkill.skill.name}
              </h3>

              <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
                {selectedSkill.skill.description}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-3.5 lg:min-w-[260px]">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                Applied In
              </span>
              <div className="flex flex-wrap gap-1.5">
                {selectedSkill.skill.usedIn.map((projName) => (
                  <a
                    key={projName}
                    href={projName === "Portfolio" ? "#profile" : "#projects"}
                    className="group inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-xs font-medium text-[var(--accent-teal)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-teal)]"
                  >
                    <span>{projName}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="h-3 w-3 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Clickable Stack Cards Grid */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGroups.map((group, idx) => {
          const GroupIcon = CATEGORY_ICONS[group.tag] ?? Code2;
          return (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -2.5 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.24, delay: idx * 0.025 }}
              className="group flex flex-col rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--accent-teal)]/55 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--accent-teal)] transition-transform duration-200 group-hover:scale-105 group-hover:border-[var(--accent-teal)]/45">
                    <GroupIcon aria-hidden="true" className="h-4 w-4" />
                  </span>
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                </div>
                <span
                  style={{
                    backgroundColor: "var(--badge-sec-bg)",
                    color: "var(--badge-sec-text)",
                    borderColor: "var(--badge-sec-border)",
                  }}
                  className="rounded border px-2 py-0.5 font-mono text-[10px] font-semibold"
                >
                  {group.tag}
                </span>
              </div>

              <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                {group.summary}
              </p>

              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => {
                  const isActive = selectedSkill.skill.name === item.name;
                  return (
                    <li key={item.name}>
                      <motion.button
                        type="button"
                        aria-pressed={isActive}
                        whileHover={{ y: -1.5 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ duration: 0.14 }}
                        onClick={() =>
                          setSelectedSkill({
                            groupTag: group.tag,
                            groupTitle: group.title,
                            skill: item,
                          })
                        }
                        className={`min-h-[32px] rounded-md border px-2.5 py-1 font-mono text-xs transition-colors ${
                          isActive
                            ? "border-[var(--accent-teal)] bg-[var(--bg-pill-active)] font-semibold text-[var(--accent-teal)] shadow-sm"
                            : "border-[var(--border-subtle)] bg-[var(--bg-well)] text-[var(--text-primary)] hover:border-[var(--accent-teal)]/60 hover:text-[var(--accent-teal)]"
                        }`}
                      >
                        {item.name}
                      </motion.button>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
