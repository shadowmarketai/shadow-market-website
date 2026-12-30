import type { MetadataRoute } from "next";
import { SITE_CONFIG } from "@/lib/constants";

const ROUTES = [
  "",
  "/about",
  "/services",
  "/services/digital-marketing",
  "/services/ai-development",
  "/portfolio",
  "/technology",
  "/blog",
  "/contact",
  "/book",
  "/privacy-policy",
  "/terms-of-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((path) => ({ url: `${SITE_CONFIG.url}${path}` }));
}
