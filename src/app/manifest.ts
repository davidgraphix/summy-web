import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "Mega Dealers",
    short_name: "Mega Dealers",
    description: "Shop TVs, fridges, air conditioners and more.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#d3142f",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}