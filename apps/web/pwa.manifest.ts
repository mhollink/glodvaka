import type { ManifestOptions } from "vite-plugin-pwa";

export const manifest = {
  id: "/",
  name: "GLÓÐVAKA",
  short_name: "Glóðvaka",
  description:
    "An offline-first, Norse-inspired idle RPG. Explore the world, train your skills, gather resources and fight monsters.",
  lang: "en",
  dir: "ltr",
  start_url: "/",
  scope: "/",
  display: "standalone",
  orientation: "any",
  theme_color: "#151311",
  background_color: "#151311",
  categories: ["games", "entertainment"],
  prefer_related_applications: false,
  icons: [
    {
      src: "/pwa-192x192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/pwa-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/pwa-maskable-512x512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "maskable",
    },
  ],
} satisfies Partial<ManifestOptions>;
