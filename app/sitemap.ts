import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://maofelevators.com";
  const lastModified = new Date();

  const routes = ["", "/about", "/services", "/process", "/projects", "/videos", "/contact", "/accessibility"];

  return routes.map((route) => {
    const normalizedRoute = route === "" ? "/" : `${route}/`;
    return{
      url: `${baseUrl}${normalizedRoute}`,
      lastModified,
      changeFrequency: route === "" ? "weekly" : "monthly",
      priority: route === "" ? 1 : 0.8,
    }
    
  });
}