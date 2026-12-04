import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Art of Essence",
    short_name: "Art of Essence",
    description:
      "Rwanda's niche fragrance boutique. Rare ingredients, timeless compositions, crafted for those who seek the extraordinary.",
    start_url: "/",
    display: "standalone",
    background_color: "#F3EDE4",
    theme_color: "#0E0B09",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
