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
    // Split heavy vendor chunks for long-term caching and lower initial bundle size.
    rollupOptions: {
      output: {
        manualChunks: (id) => {
          // Split static page-config data so it caches separately from app code.
          if (id.includes("/src/data/configs/") || id.endsWith("/src/data/pageConfigs.ts")) {
            return "page-configs";
          }
          if (!id.includes("node_modules")) return undefined;
          // CRITICAL: React core MUST be grouped first so every other vendor chunk
          // can resolve `createContext`, `useState`, etc. at evaluation time.
          if (
            /[\\/]node_modules[\\/](react|react-dom|scheduler|use-sync-external-store|react-is|prop-types|object-assign)[\\/]/.test(
              id
            )
          ) {
            return "vendor-react";
          }
          // 3D / WebGL — only loaded when Surface3DPlot mounts
          if (id.includes("three") || id.includes("@react-three")) return "vendor-three";
          // Symbolic math engines — heavy
          if (id.includes("algebrite") || id.includes("big-integer")) return "vendor-algebrite";
          if (id.includes("mathjs")) return "vendor-mathjs";
          // Math typesetting
          if (id.includes("katex")) return "vendor-katex";
          // PDF export
          if (id.includes("jspdf") || id.includes("html2canvas")) return "vendor-jspdf";
          // Charts
          if (id.includes("recharts") || id.includes("d3-")) return "vendor-recharts";
          // UI primitives
          if (id.includes("@radix-ui")) return "vendor-radix";
          // Form / validation utilities
          if (
            id.includes("react-hook-form") ||
            id.includes("@hookform") ||
            id.includes("zod")
          ) return "vendor-forms";
          // Date utilities (used by calendar/day-picker)
          if (id.includes("date-fns") || id.includes("react-day-picker")) return "vendor-dates";
          // Carousel / drawer / overlays
          if (
            id.includes("embla-carousel") ||
            id.includes("vaul") ||
            id.includes("sonner") ||
            id.includes("cmdk") ||
            id.includes("input-otp") ||
            id.includes("react-resizable-panels")
          ) return "vendor-overlays";
          // Icons (huge if not split)
          if (id.includes("lucide-react")) return "vendor-icons";
          // Routing + state
          if (id.includes("react-router") || id.includes("@tanstack/react-query")) return "vendor-router";
          // Core react bundle
          if (id.includes("react-dom") || id.includes("scheduler") || id.includes("react/")) return "vendor-react";
          return "vendor-misc";
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
}));
