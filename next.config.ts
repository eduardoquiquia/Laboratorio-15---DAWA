import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Oculta el indicador flotante de desarrollo de Next.js (no afecta producción).
  devIndicators: false,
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
