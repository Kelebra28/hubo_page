import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    qualities: [60, 75],
  },
  redirects: async () => [
    { source: "/contacto", destination: "/#contacto", permanent: true },
    { source: "/informacion", destination: "/", permanent: true },
    { source: "/nuevos", destination: "/", permanent: true },
    { source: "/inversiones-terrenos", destination: "/blog/inversiones-terrenos/", permanent: true },
  ],
};

export default nextConfig;
