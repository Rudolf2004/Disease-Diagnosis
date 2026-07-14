import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "TropiCare AI Disease Assistant",
    short_name: "TropiCare AI",
    description: "Academic disease diagnosis PWA built with React and local symptom rules.",
    start_url: "/",
    display: "standalone",
    background_color: "#f5fbfa",
    theme_color: "#087f6b",
    orientation: "portrait",
    categories: ["education", "medical"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }
    ]
  };
}
