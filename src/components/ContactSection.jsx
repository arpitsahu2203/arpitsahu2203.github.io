import { useState } from "react";
import { Check, Copy, ExternalLink, FileDown, Mail, MapPin } from "lucide-react";
import { profile } from "../data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20"
    >
      <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs uppercase tracking-widest text-[var(--accent-teal)]">
              04 // CONNECT
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
              Let&apos;s Build Reliable Backend Systems
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {profile.availability}. Reach out for backend developer, Java, or
              software engineering roles and internships.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[var(--accent-teal)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-teal-ink)] transition-colors hover:bg-[var(--accent-teal-hover)]"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                <span>{profile.email}</span>
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-well)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-teal)]"
              >
                {copied ? (
                  <>
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 text-[var(--accent-teal)]"
                    />
                    <span>Copied Email</span>
                  </>
                ) : (
                  <>
                    <Copy aria-hidden="true" className="h-4 w-4" />
                    <span>Copy Email</span>
                  </>
                )}
              </button>

              {profile.hasResumePdf && (
                <a
                  href={profile.resumePath}
                  download="Arpit_Sahu_Resume.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-well)] px-4 py-2.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
                >
                  <FileDown aria-hidden="true" className="h-4 w-4" />
                  <span>Resume PDF</span>
                </a>
              )}
            </div>

            <div aria-live="polite" className="sr-only">
              {copied ? `Copied ${profile.email} to clipboard.` : ""}
            </div>
          </div>

          <div className="space-y-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-well)] p-5 lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-xs text-[var(--text-muted)]">
              <MapPin
                aria-hidden="true"
                className="h-4 w-4 text-[var(--accent-amber)]"
              />
              <span>
                {profile.location} · {profile.timezone}
              </span>
            </div>

            <ul className="space-y-2 pt-2">
              {profile.socialLinks.map((social) => (
                <li key={social.id}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-[42px] items-center justify-between rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-sm text-[var(--text-primary)] transition-all duration-150 hover:-translate-y-0.5 hover:border-[var(--accent-teal)]"
                  >
                    <span className="font-mono text-xs font-semibold">
                      {social.label}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--accent-teal)]">
                      {social.handle}
                      <ExternalLink
                        aria-hidden="true"
                        className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
