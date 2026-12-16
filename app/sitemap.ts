import type { MetadataRoute } from "next";

export const dynamic = "force-static";

const BASE_URL = "https://ishootrawdotcom-ctrl.github.io/sublymastyle";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  return [
    {
      url: `${BASE_URL}/`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 1,
    },
    // Si tienes rutas adicionales (ej. /catalogo, /servicios), agrégalas aquí igual:
    // {
    //   url: `${BASE_URL}/catalogo`,
    //   lastModified: now,
    //   changeFrequency: "weekly",
    //   priority: 0.8,
    // },
  ];
}
