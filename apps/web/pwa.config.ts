import type { VitePWAOptions } from "vite-plugin-pwa";
import { manifest } from "./pwa.manifest.ts";

export const pwaConfig = {
  strategies: "generateSW",
  registerType: "prompt",
  injectRegister: false,

  manifest,

  includeAssets: ["favicon.png", "icon.png", "apple-touch-icon.png"],

  workbox: {
    globPatterns: [
      "**/*.{js,css,html,json,png,jpg,jpeg,webp,svg,ico,avif,woff,woff2,ttf,otf,mp3,ogg,wav}",
    ],

    maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,

    navigateFallback: "index.html",

    cleanupOutdatedCaches: true,

    clientsClaim: false,
    skipWaiting: false,
  },

  devOptions: {
    enabled: false,
  },
} satisfies Partial<VitePWAOptions>;
