import { profile } from "../data/profile";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-well)]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-4 py-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p className="font-mono">
          {profile.name} · Java &amp; Spring Boot Portfolio
        </p>
        <p className="font-mono">
          Built with React, JavaScript &amp; Tailwind CSS · Hosted on GitHub Pages
        </p>
      </div>
    </footer>
  );
}
