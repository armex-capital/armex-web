import type { NextConfig } from "next";

/**
 * Exportación estática: `npm run build` genera la carpeta `out/` (HTML + archivos),
 * igual que el sitio actual en Cloudflare Pages. No requiere servidor.
 * cacheComponents y partialPrefetching no son compatibles con `output: "export"`.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
