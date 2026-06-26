import type { NextConfig } from "next";

const apiBackendUrl = process.env.API_BACKEND_URL?.replace(/\/$/, "");

const nextConfig: NextConfig = {
  reactCompiler: true,
  async redirects() {
    return [
      { source: "/favicon.ico", destination: "/icon", permanent: false },
      { source: "/sign-up", destination: "/signup", permanent: true },
      { source: "/register", destination: "/signup", permanent: true },
      { source: "/create-account", destination: "/signup", permanent: true },
      { source: "/auth/signup", destination: "/signup", permanent: true },
    ];
  },
  async rewrites() {
    if (!apiBackendUrl) return [];
    return [
      {
        source: "/api/v1/:path*",
        destination: `${apiBackendUrl}/:path*`,
      },
    ];
  },
};

export default nextConfig;
