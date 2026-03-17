import "dotenv/config";
import "reflect-metadata";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "node:path";

import svgr from "vite-plugin-svgr";

import tailwindcss from "@tailwindcss/vite";

// More info at: https://storybook.js.org/docs/next/writing-tests/integrations/vitest-addon
console.log("ENV:", process.env.NODE_ENV);

// import { viteStaticCopy } from "vite-plugin-static-copy";

const manualChunks = (id: string) => {
  if (!id.includes("node_modules")) return;

  // Helper to check module path
  const hasModule = (...names: string[]) =>
    names.some(
      (name) =>
        id.includes(`/node_modules/${name}/`) ||
        id.includes(`/node_modules/${name}`),
    );

  // Icons - check first, no dependencies on React internals
  if (hasModule("@fortawesome", "fortawesome")) {
    return "icons-vendor";
  }

  // Utilities (pure JS, no React)
  if (hasModule("lodash", "lodash-es", "date-fns", "axios", "change-case")) {
    return "utils-vendor";
  }

  // YAML/data parsing (pure JS)
  if (hasModule("yaml", "js-yaml", "papaparse")) {
    return "data-vendor";
  }

  // React ecosystem - comprehensive list of all React-dependent packages
  if (
    hasModule(
      // React core
      "react",
      "react-dom",
      "scheduler",
      // React Router
      "react-router",
      "@remix-run",
      // State management
      "zustand",
      "immer",
      "use-sync-external-store",
      // React UI libraries
      "react-error-boundary",
      "react-helmet",
      "react-modal",
      "react-top-loading-bar",
      "react-widgets",
      "@uidotdev/usehooks",
      // Form libraries
      "zod",
      "@zod",
      // React utils
      "prop-types",
      "warning",
      "object-assign",
      "exenv",
    )
  ) {
    return "react-vendor";
  }

  // Everything else
  return "vendor";
};

// https://vite.dev/config/
export default defineConfig({
  esbuild: {
    target: "es2022",
    supported: {
      "top-level-await": true,
    },
    drop: process.env.NODE_ENV === "production" ? ["console", "debugger"] : [],
    //include: ["**/*.stories.*", "**/.storybook/**/*"],
    exclude: ["**/*.stories.*", "**/.storybook/**/*"],
  },
  build: {
    minify: "esbuild",
    target: "es2022",
    sourcemap: true,
    // Suppress chunk size warning (vendor chunk is ~580KB which is acceptable)
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: "./index.html",
      },
      output: {
        manualChunks,
        // Suppress circular chunk warning - it's benign in this case
        // The circular dependency is due to shared utilities between chunks
      },
      onwarn(warning, warn) {
        // Suppress circular dependency warnings for vendor chunks
        if (
          warning.code === "CIRCULAR_DEPENDENCY" ||
          (warning.message && warning.message.includes("Circular"))
        ) {
          return;
        }
        warn(warning);
      },
      external: (id: string) => {
        // Exclude Storybook files and directories from build
        return (
          id.includes(".stories.") ||
          id.includes(".storybook") ||
          id.endsWith(".stories.ts") ||
          id.endsWith(".stories.tsx") ||
          id.endsWith(".stories.js") ||
          id.endsWith(".stories.jsx")
        );
      },
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    svgr({
      // svgr options: https://react-svgr.com/docs/options/
      svgrOptions: {
        exportType: "default",
        ref: true,
        svgo: false,
        titleProp: true,
      },
      include: "**/*.svg",
    }),
  ],
  resolve: {
    tsconfigPaths: true,
    alias: {
      "@": resolve(__dirname, "./src"),
    },
  },
  preview: {
    port: 8080,
  },
  worker: {
    format: "es",
  },
  publicDir: "./public",
  optimizeDeps: {
    rolldownOptions: {
      optimization: {},
    },
  },
});
// https://www.typeonce.dev/snippet/vite-js-type-safe-web-worker-with-react
