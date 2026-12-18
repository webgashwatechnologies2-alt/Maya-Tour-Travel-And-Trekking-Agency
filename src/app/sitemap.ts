import type { MetadataRoute } from "next";
import { SITE_ORIGIN } from "../lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
  {
    url: SITE_ORIGIN + "/",
    changeFrequency: "weekly",
    priority: 1,
  },
  {
    url: SITE_ORIGIN + "/winter-spiti",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    url: SITE_ORIGIN + "/terms",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: SITE_ORIGIN + "/refund",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  {
    url: SITE_ORIGIN + "/privacy",
    changeFrequency: "yearly",
    priority: 0.3,
  },
  ];
}
