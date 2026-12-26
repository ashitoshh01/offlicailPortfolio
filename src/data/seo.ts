import { DATA } from "@/data/resume";

/**
 * Centralized SEO configuration for consistent metadata and structured data
 * across HTML meta tags, Open Graph, Twitter Cards, and JSON-LD schemas.
 */
export const SEO = {
  siteName: DATA.name,
  alternateSiteName: "Ashitosh Lavhate Portfolio",
  url: DATA.url,
  title: `${DATA.name} — Software Engineer & Full-Stack Developer`,
  titleTemplate: `%s | ${DATA.name}`,
  description:
    "Ashitosh Lavhate is a Software Engineer based in Pune, building full-stack applications, scalable backend systems, AI-powered products and developer tools.",
  locale: "en_US",
  ogImage: `${DATA.url}/opengraph-image`,
} as const;
