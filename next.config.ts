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
  // Old language links (/?lang=hi) go to the real language pages, and /en goes to the
  // English page at /. Other query values, such as UTM tags, are passed through.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      {
        source: "/",
        has: [{ type: "query", key: "lang", value: "hi" }],
        destination: "/hi",
        permanent: true,
      },
      {
        source: "/",
        has: [{ type: "query", key: "lang", value: "gu" }],
        destination: "/gu",
        permanent: true,
      },
    ];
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
