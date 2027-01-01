import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    // Hostinger's build sandbox blocks the loopback sockets Turbopack uses for PostCSS child processes.
    turbopackPluginRuntimeStrategy: "workerThreads",
    // One 404 page for the whole site, needed because /, /hi and /gu have separate root layouts.
    globalNotFound: true,
  },
  // Old language links (/?lang=hi) are redirected in src/proxy.ts.
  async redirects() {
    return [{ source: "/en", destination: "/", permanent: true }];
  },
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
