import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { resolve, sep } from "node:path";
import { existsSync, readFileSync, readdirSync, realpathSync } from "node:fs";
import { guideFiles, guideMiddleware, interactiveGuideStylesheet } from "./guide-pages.js";
import { notesGuideFiles, notesGuideMiddleware } from "./jm-notes/guide/pages.js";
import { reviewPolicy } from "./jm-notes/privacy/review.js";
import { deploymentFiles } from "./deployment-files.js";

const publicRoot = new URL("./public/", import.meta.url);
const publicationRoot = fileURLToPath(new URL("./dist", import.meta.url));

// Vite empties its output directory before writing. Protect pending uploads
// even if a command-line override targets dist, a parent or a subdirectory.
function protectPublicationDirectory({ root, build }) {
  const directory = (path) => {
    const absolute = resolve(root, path);
    const canonical = (existsSync(absolute) ? realpathSync(absolute) : absolute).toLowerCase();
    return canonical.endsWith(sep) ? canonical : canonical + sep;
  };
  const pending = directory(publicationRoot);
  const outputs = [build.rollupOptions.output].flat().map(output => output?.dir);
  for (const path of [build.outDir, ...outputs]) {
    if (path == null) continue;
    const target = directory(path);
    if (target.startsWith(pending) || pending.startsWith(target)) {
      throw new Error("Build output overlaps web/dist. Use web/build or a separate staging directory.");
    }
  }
}

function* productionAssets(directory = publicRoot, prefix = "") {
  for (const entry of readdirSync(directory, { withFileTypes: true })
    .sort((left, right) => left.name.localeCompare(right.name))) {
    const path = prefix + entry.name;
    if (entry.name.startsWith(".") || path === "jm-authenticator/testflight" ||
        path === "jm-authenticator/guide/shared/catalogs" ||
        ["jm-authenticator/guide/shared/header.html", "jm-authenticator/guide/shared/app-terms.json"].includes(path) ||
        /^jm-authenticator\/(?:support|guide(?:\/v[\d.]+)?)\/index\.html$/.test(path)) continue;
    if (entry.isDirectory()) yield* productionAssets(new URL(entry.name + "/", directory), path + "/");
    else if (entry.isFile()) yield { path, bytes: readFileSync(new URL(entry.name, directory)) };
  }
}

export default defineConfig(({ command }) => ({
  publicDir: command === "build" ? false : "public",
  base: "/",
  appType: "mpa",
  build: {
    outDir: "build",
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: fileURLToPath(new URL("./index.html", import.meta.url)),
        notes: fileURLToPath(new URL("./jm-notes/index.html", import.meta.url)),
        contact: fileURLToPath(new URL("./contact/index.html", import.meta.url)),
        navigation: fileURLToPath(new URL("./i18n/navigation.js", import.meta.url)),
        impressum: fileURLToPath(new URL("./impressum/index.html", import.meta.url)),
        shareMonitor: fileURLToPath(new URL("./share-monitor/index.html", import.meta.url)),
      },
      output: {
        entryFileNames: (chunk) => chunk.name === "navigation"
          ? "jm-authenticator/navigation.js" : "assets/[name]-[hash].js",
      },
    },
  },
  plugins: [
    react(),
    {
      name: "jegprofil-release-package",
      apply: "build",
      configResolved: protectPublicationDirectory,
      generateBundle() {
        for (const { path, bytes } of productionAssets()) {
          this.emitFile({ type: "asset", fileName: path, source: bytes });
        }
        for (const { path, html } of [...guideFiles(), ...notesGuideFiles()]) {
          this.emitFile({ type: "asset", fileName: path, source: html });
        }
        this.emitFile({ type: "asset", fileName: interactiveGuideStylesheet.path, source: interactiveGuideStylesheet.css });
        for (const file of deploymentFiles) {
          this.emitFile({
            type: "asset",
            fileName: file.destination,
            source: readFileSync(new URL(file.source, import.meta.url)),
          });
        }
      },
    },
    {
      name: "jm-authenticator-privacy-local-preview",
      apply: "serve",
      configurePreviewServer(server) {
        server.middlewares.use(reviewPolicy);
      },
      configureServer(server) {
        server.middlewares.use(reviewPolicy);
        server.middlewares.use(guideMiddleware);
        server.middlewares.use(notesGuideMiddleware);
        // Vite's public-file middleware does not resolve directory index pages.
        server.middlewares.use((req, _res, next) => {
          if (req.url?.split("?")[0] === "/jm-authenticator/navigation.js") {
            req.url = req.url.replace("/jm-authenticator/navigation.js", "/i18n/navigation.js");
          }
          const policyPath = req.url?.split("?")[0];
          if (policyPath === "/jm-authenticator/privacy/" ||
              policyPath === "/jm-authenticator/privacy/zh-Hans/") {
            req.url = req.url.replace(policyPath, policyPath + "index.html");
          }
          if (req.url?.split("?")[0] === "/jm-authenticator/support/") {
            req.url = req.url.replace(
              "/jm-authenticator/support/",
              "/jm-authenticator/support/index.html",
            );
          }
          if (req.url?.split("?")[0] === "/jm-notes/guide/") {
            req.url = req.url.replace("/jm-notes/guide/", "/jm-notes/guide/index.html");
          }
          if (req.url?.split("?")[0] === "/privacy/") {
            req.url = req.url.replace("/privacy/", "/privacy/index.html");
          }
          if (req.url?.split("?")[0] === "/jm-authenticator/guide/") {
            req.url = req.url.replace(
              "/jm-authenticator/guide/",
              "/jm-authenticator/guide/index.html",
            );
          }
          next();
        });
      },
    },
  ],
  server: {
    port: 5173,
    proxy: {
      "/contact/send.php": "http://localhost:8080",
      "/api": "http://localhost:8080",
      "/health": "http://localhost:8080"
    }
  }
}));
