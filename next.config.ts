import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  redirects: async () => [{ source: "/nuevos", destination: "/", permanent: true }],
};

export default nextConfig;
