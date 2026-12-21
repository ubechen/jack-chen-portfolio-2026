import { defineConfig, type PreviewServer, type ViteDevServer } from "vite";
import { localPlayLab } from "./server/playLab";
import { createBoard } from "./server/wishes";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { componentTagger } from "lovable-tagger";

function localWishes(server: ViteDevServer | PreviewServer) {
  const board = createBoard(path.resolve(server.config.root, "wishes.local"));
  server.middlewares.use("/api/wishes", board);
}

// Only expose asset names. Missing or invalid PDFs must never produce a download link.
function workshopAssets() {
  const dir = path.resolve(__dirname, "public/workshop");
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true })
    .filter(entry => entry.isFile() && /^[a-z0-9-]+\.(pdf|webp|avif)$/i.test(entry.name))
    .map(entry => entry.name)
    .filter(name => !/\.pdf$/i.test(name) ||
      readFileSync(path.join(dir, name)).subarray(0, 5).toString() === "%PDF-");
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  // Custom domain (taiyun.design) uses base = "/"
  // GitHub Pages repo URL uses base = "/jack-chen-portfolio-2026/"
  // CUSTOM_DOMAIN=true → "/" | GITHUB_PAGES=true → "/jack-chen-portfolio-2026/" | default → "/"
  base:
    process.env.CUSTOM_DOMAIN === "true"
      ? "/"
      : process.env.GITHUB_PAGES === "true"
        ? "/jack-chen-portfolio-2026/"
        : "/",
  define: { __WORKSHOP_ASSETS__: JSON.stringify(workshopAssets()) },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    { name: "local-play-lab", configureServer: localPlayLab, configurePreviewServer: localPlayLab },
    { name: "local-wishes", configureServer: localWishes, configurePreviewServer: localWishes },
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssgOptions: {
    // Wait for the generated loader manifest hash in the document before hydration.
    script: "defer",
    formatting: "minify",
  },
}));
