import type { MetadataRoute } from "next";
import { getAllWorks, getSiteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const works = getAllWorks();

  const workEntries: MetadataRoute.Sitemap = works.map((work) => ({
    url: new URL(`/works/${work.slug}`, siteUrl).toString(),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [
    {
      url: siteUrl.toString(),
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: new URL("/projects", siteUrl).toString(),
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...workEntries,
  ];
}
