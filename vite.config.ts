import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "es2020",
    cssCodeSplit: true,
    sourcemap: false,
    chunkSizeWarningLimit: 1200,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          // IMPORTANT: do NOT manually chunk React, react-dom, scheduler, or
          // anything that depends on React at module-init time (radix, router,
          // tanstack, helmet, etc). Splitting them causes load-order bugs
          // ("Cannot read properties of undefined (reading 'createContext')")
          // because sibling vendor chunks can execute before the React chunk.
          // Only split heavy, lazily-imported libs that don't touch React init.
          if (id.includes("mathjs")) return "vendor-mathjs";
          if (id.includes("algebrite")) return "vendor-algebrite";
          if (id.includes("three")) return "vendor-three";
          if (id.includes("jspdf") || id.includes("html2canvas")) return "vendor-pdf";
          if (id.includes("katex")) return "vendor-katex";
          // Let Vite handle everything else (React + UI libs together).
          return undefined;
        },
      },
    },
  },
}));
