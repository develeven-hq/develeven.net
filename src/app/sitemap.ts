import type { MetadataRoute } from "next";
import { WORK_PROJECTS } from "@/components/sections/work/workData";

const BASE_URL = "https://develeven.net";

const STATIC_ROUTES: ReadonlyArray<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/services", changeFrequency: "monthly", priority: 0.9 },
  {
    path: "/services/web-development",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/custom-software",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/game-development",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  {
    path: "/services/website-maintenance",
    changeFrequency: "monthly",
    priority: 0.9,
  },
  { path: "/work", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pricing", changeFrequency: "monthly", priority: 0.8 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/contact", changeFrequency: "monthly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));

  const workEntries: MetadataRoute.Sitemap = WORK_PROJECTS.map((project) => ({
    url: `${BASE_URL}/work/${project.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticEntries, ...workEntries];
}
