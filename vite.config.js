import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// Automatically resolves the GitHub Pages base path when deployed via GitHub Actions:
// - User/Org site (<user>.github.io) -> "/"
// - Project site (<user>.github.io/<repo>) -> "/<repo>/"
function resolveBasePath() {
  const repo = process.env.GITHUB_REPOSITORY;
  if (!repo) return "/";
  const [, repoName] = repo.split("/");
  if (!repoName || repoName.endsWith(".github.io")) {
    return "/";
  }
  return `/${repoName}/`;
}

export default defineConfig({
  base: resolveBasePath(),
  plugins: [react(), tailwindcss()],
});
