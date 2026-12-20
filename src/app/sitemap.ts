import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

const routes = ["", "/about", "/divisions", "/complaints", "/track", "/projects", "/projects/food", "/projects/food-security", "/projects/water", "/projects/power", "/projects/e-generator", "/registration-portal", "/fpos", "/membership", "/registration-portal/advisory-board", "/registration-portal/bpl-family", "/tenders", "/tenders/fpo", "/tenders/foods-raw-materials", "/tenders/power", "/tenders/water", "/tenders/others", "/donate", "/contact", "/service", "/faq", "/feedback", "/privacy", "/terms", "/refunds", "/shipping", "/pricing", "/downloads", "/agriboi", "/homeboi"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((r) => ({
    url: `${site.url}${r}`,
    changeFrequency: "monthly",
    priority: r === "" ? 1 : 0.7,
  }));
}
