import type { MetadataRoute } from "next";
import { SITE } from "@/content/share";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", "/receipts", "/player"].map((path) => ({
    url: SITE + path,
  }));
}
