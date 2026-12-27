import { defineConfig, type Plugin, type PreviewServer, type ViteDevServer } from "vite";
import { localPlayLab } from "./server/playLab";
import { createBoard } from "./server/wishes";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createHash } from "node:crypto";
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

// Keep the four posters out of SSG's automatic image preloads. Only the
// selected scene is fetched and replacing its WebP invalidates its cache.
function campusStills() {
  return Object.fromEntries(["day", "night", "day-christmas", "night-christmas"].map(scene => {
    const file = `campus/arrival-${scene}.webp`;
    const bytes = readFileSync(path.resolve(__dirname, "public", file));
    const version = createHash("sha256").update(bytes).digest("hex").slice(0, 12);
    return [scene, `${file}?v=${version}`];
  }));
}

// An iOS tab can resume with an older entry script after Pages has replaced
// its assets. Keep those URLs valid without shipping a second JS runtime.
function exhibitStyles(): Plugin {
  const previous = ["exhibit-CFBXqovW.css", "exhibit-_xBgvlYT.css", "exhibit-B73qzhn_.css"];
  let base: string;
  let sheet: string | undefined;
  return {
    name: "exhibit-styles",
    apply: "build",
    enforce: "post",
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml(_html, { bundle }) {
      // Load the shared CSS in the document before React.lazy runs. Vite
      // recognises the existing link by its exact href and skips the preload.
      sheet = Object.keys(bundle ?? {}).find(file => /^assets\/exhibit-[\w-]+\.css$/.test(file));
      if (!sheet) return;
      // Append after the recovery script and the app's base stylesheet.
      return [{ tag: "link", injectTo: "head", attrs: { rel: "stylesheet", crossorigin: "", href: base + sheet } }];
    },
    generateBundle(_options, bundle) {
      const css = sheet && bundle[sheet];
      if (!css || css.type !== "asset") return;
      for (const name of previous) {
        const fileName = "assets/" + name;
        if (!bundle[fileName]) this.emitFile({ type: "asset", fileName, source: css.source });
      }
    },
  };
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
  define: {
    __WORKSHOP_ASSETS__: JSON.stringify(workshopAssets()),
    __CAMPUS_STILLS__: JSON.stringify(campusStills()),
  },
  server: {
    host: "::",
    port: 8080,
  },
  plugins: [
    react(),
    exhibitStyles(),
    {
      name: "retry-module-urls",
      apply: "build",
      transformIndexHtml(html, { bundle }) {
        // The entry is loaded via script.src. Its imports must keep the same URL
        // to avoid loading a second instance of React during recovery.
        const chunks = Object.values(bundle ?? {})
          .filter(item => item.type === "chunk" && !item.isEntry)
          .map(item => item.fileName);
        return html.replace("[/* retry-chunks */]", () => JSON.stringify(chunks));
      },
    } satisfies Plugin,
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
