import type { MetadataRoute } from "next";

// Keep this URL in sync with CANONICAL in app/layout.tsx.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://veneers-goondiwindi.sparklingwhitedental.com.au/",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
