import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = ["", "/about", "/divisions", "/projects", "/projects/water", "/projects/water-filter-plant", "/registration-portal", "/donate", "/contact", "/careers", "/healthcare", "/service", "/faq", "/feedback", "/privacy", "/terms", "/refunds", "/shop", "/track-order", "/downloads", "/agriboi", "/homeboi"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
