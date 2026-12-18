import { useState } from "react";
import { Menu, X, Terminal, FileDown, Sun, Moon } from "lucide-react";
import { profile } from "../data/profile";
import { useScrollSpy } from "../hooks/useScrollSpy";

const NAV_ITEMS = [
  { id: "profile", label: "Overview" },
  { id: "projects", label: "Systems" },
  { id: "skills", label: "Stack" },
  { id: "track-record", label: "Track Record" },
  { id: "contact", label: "Contact" },
];

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

export function Navbar({ theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeId, scrollProgress, supportsNativeTimeline } =
    useScrollSpy(SECTION_IDS);

  const isDark = theme === "dark";

  return (
    <header
      style={{ backgroundColor: "var(--bg-header)" }}
      className="sticky top-0 z-40 border-b border-[var(--border-subtle)] backdrop-blur-md transition-colors"
    >
      <a
        href="#main-content"
        className="visually-hidden fixed left-4 top-3 z-50 rounded-md bg-[var(--accent-teal)] px-4 py-2 text-sm font-semibold text-[var(--accent-teal-ink)]"
      >
        Skip to main content
      </a>

      {/* Top scroll progress bar */}
      <div
        aria-hidden="true"
        className={`scroll-progress-bar pointer-events-none fixed left-0 top-0 z-50 h-[2px] w-full origin-left bg-gradient-to-r from-[var(--accent-amber)] via-[var(--accent-teal)] to-[var(--accent-blue)] ${
          supportsNativeTimeline ? "native-scroll-timeline" : ""
        }`}
        style={
          supportsNativeTimeline
            ? undefined
            : { transform: `scaleX(${scrollProgress})` }
        }
      />

      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex shrink-0 items-center gap-3 whitespace-nowrap">
          <a
            href="#profile"
            className="inline-flex min-h-[36px] items-center gap-2 whitespace-nowrap font-mono text-sm font-semibold tracking-wider text-[var(--text-primary)]"
          >
            <Terminal
              aria-hidden="true"
              className="h-4 w-4 shrink-0 text-[var(--accent-teal)]"
            />
            <span>{profile.brand}</span>
            <span className="text-[var(--accent-teal)]">
              // {profile.brandTag}
            </span>
          </a>

          <span className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)] lg:inline-flex">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[var(--accent-amber)]"
            />
            2027 CSE · OPEN
          </span>
        </div>

        <nav aria-label="Primary" className="scrollspy-nav hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : "false"}
                    className={`scrollspy-link inline-flex min-h-[36px] items-center whitespace-nowrap border-b-2 px-3 py-1.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "target-current border-[var(--accent-teal)] text-[var(--accent-teal)]"
                        : "border-transparent text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 whitespace-nowrap">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            aria-pressed={!isDark}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)]"
          >
            {isDark ? (
              <Sun aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
            ) : (
              <Moon aria-hidden="true" className="h-3.5 w-3.5 text-[var(--accent-teal)]" />
            )}
            <span className="hidden sm:inline">
              {isDark ? "Light" : "Dark"}
            </span>
          </button>

          {profile.hasResumePdf && (
            <a
              href={profile.resumePath}
              download="Arpit_Sahu_Resume.pdf"
              className="hidden min-h-[36px] items-center gap-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-1.5 font-mono text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-teal)] hover:text-[var(--accent-teal)] lg:inline-flex"
            >
              <FileDown aria-hidden="true" className="h-3.5 w-3.5" />
              Resume
            </a>
          )}

          <button
            type="button"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile"
          className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : "false"}
                    onClick={() => setMobileOpen(false)}
                    className={`flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 text-sm font-medium ${
                      isActive
                        ? "bg-[var(--bg-pill-active)] text-[var(--accent-teal)]"
                        : "text-[var(--text-muted)] hover:bg-[var(--bg-well)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs opacity-70">
                      #{item.id}
                    </span>
                  </a>
                </li>
              );
            })}
            {profile.hasResumePdf && (
              <li>
                <a
                  href={profile.resumePath}
                  download="Arpit_Sahu_Resume.pdf"
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center justify-between rounded-md px-3 py-2 font-mono text-xs font-medium text-[var(--accent-teal)] hover:bg-[var(--bg-well)]"
                >
                  <span>Download Resume PDF</span>
                  <FileDown aria-hidden="true" className="h-4 w-4" />
                </a>
              </li>
            )}
          </ul>
        </nav>
      )}
    </header>
  );
}
