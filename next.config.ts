import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    qualities: [60, 75],
    remotePatterns: [new URL("https://www.construyehogar.com/wp-content/uploads/2016/01/**")],
  },
  redirects: async () => [{ source: "/nuevos", destination: "/", permanent: true }],
};

export default nextConfig;
