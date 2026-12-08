import type { MetadataRoute } from "next";

const BASE_URL = "https://beheld.tech";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/events", "/membership", "/apply"];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}
