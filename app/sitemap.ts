import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { electricalServiceHref, electricalServices } from "@/lib/electrical-services";

export default function sitemap(): MetadataRoute.Sitemap {
  const servicePages = electricalServices.map(electricalServiceHref);
  return ["", "/about", "/digital-marketing-services", ...servicePages, "/work", "/contact"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
