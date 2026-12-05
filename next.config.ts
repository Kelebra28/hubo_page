import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    qualities: [60, 75],
  },
  redirects: async () => [{ source: "/nuevos", destination: "/", permanent: true }],
};

export default nextConfig;
