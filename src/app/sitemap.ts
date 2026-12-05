import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/doe", "/historias", "/sobre", "/contato"].map((p) => ({ url: `${siteConfig.url}${p}`, lastModified: new Date() }));
}
