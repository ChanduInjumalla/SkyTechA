import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SkyTech Aluminium | Architectural Windows, Glass & Interiors",
    short_name: "SkyTech Aluminium",
    description:
      "Precision aluminium windows, ventilators, doors, LED mirrors, glass partitions, and turnkey interior systems in Hyderabad.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF9F5",
    theme_color: "#FAF9F5",
    icons: [
      {
        src: "/icon.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
