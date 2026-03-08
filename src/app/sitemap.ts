import type { MetadataRoute } from "next";

import { absoluteUrl } from "@/lib/seo";
import { pagePaths } from "@/lib/site";

const priorities: Record<(typeof pagePaths)[number], number> = {
  "/": 1,
  "/moto-kurye": 0.9,
  "/acil-kurye": 0.9,
  "/kurumsal-kurye": 0.85,
  "/hizmet-bolgeleri": 0.8,
  "/iletisim": 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return pagePaths.map((path) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: priorities[path],
  }));
}
