import { motion } from "motion/react";
import { Award, BadgeCheck, GraduationCap } from "lucide-react";
import {
  achievements,
  certifications,
  education,
} from "../data/experience";

export function TrackRecordSection() {
  return (
    <section
      id="track-record"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="border-b border-[var(--border-subtle)] pb-6">
        <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-teal)]">
          03 // TRACK RECORD
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Achievements, Education &amp; Certifications
        </h2>
      </div>

      {/* Achievements */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {achievements.map((item, idx) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2.5 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.26, delay: idx * 0.05 }}
            className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-[var(--accent-amber)]/55 hover:shadow-lg sm:p-6"
          >
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--accent-amber)]">
              <Award aria-hidden="true" className="h-4 w-4" />
              <span>{item.roleOrMetric}</span>
            </div>
            <h3 className="mt-2 font-display text-lg font-bold text-[var(--text-primary)]">
              {item.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Education & Certifications */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35 }}
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-7"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-teal)]">
            <GraduationCap aria-hidden="true" className="h-4 w-4" />
            <span>Education</span>
          </div>

          <ul className="mt-4 space-y-4">
            {education.map((edu) => (
              <li
                key={edu.institution}
                className={`rounded-xl border p-4 ${
                  edu.primary
                    ? "border-[var(--accent-teal)]/45 bg-[var(--bg-well)]"
                    : "border-[var(--border-subtle)] bg-[var(--bg-well)]/70"
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                      {edu.institution}
                    </h3>
                    <p className="mt-0.5 text-sm text-[var(--text-muted)]">
                      {edu.degree}
                    </p>
                  </div>
                  <span className="rounded border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-xs font-medium text-[var(--accent-teal)]">
                    {edu.score}
                  </span>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-[var(--text-muted)]">
                  <span>{edu.period}</span>
                  <span>{edu.location}</span>
                </div>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-5 sm:p-6 lg:col-span-5"
        >
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-[var(--accent-teal)]">
            <BadgeCheck aria-hidden="true" className="h-4 w-4" />
            <span>Certifications</span>
          </div>

          <ul className="mt-4 space-y-4">
            {certifications.map((cert) => (
              <li
                key={cert.title}
                className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-4 transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-amber)]/45"
              >
                <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                  {cert.title}
                </h3>
                <p className="mt-0.5 font-mono text-xs font-medium text-[var(--accent-amber)]">
                  {cert.issuer}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {cert.topics}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
