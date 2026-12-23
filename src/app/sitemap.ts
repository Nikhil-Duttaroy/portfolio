import type { MetadataRoute } from "next";
import { SITE } from "@/content/share";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/profile", "/receipts", "/player", "/terminal"].map((path) => ({
    url: SITE + path,
  }));
}
