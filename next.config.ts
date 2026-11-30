import type { NextConfig } from "next";

const buildDate = new Date();

const nextConfig: NextConfig = {
  poweredByHeader: false,
  env: {
    // biome-ignore lint/style/useNamingConvention: build-time environment variables use uppercase names.
    BUILD_DATE: buildDate.toISOString(),
    // biome-ignore lint/style/useNamingConvention: build-time environment variables use uppercase names.
    BUILD_YEAR: String(buildDate.getFullYear()),
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  async rewrites() {
    // Old /assets URLs (shared resume links, cached share cards and image results) keep working after the move.
    return [
      { source: "/assets/images/:file", destination: "/images/home/:file" },
      { source: "/assets/videos/:file", destination: "/videos/home/:file" },
      { source: "/assets/document/:file", destination: "/documents/:file" },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
  reactStrictMode: true,
  images: {
    // AVIF first: smaller than WebP for the work photos, WebP as the fallback
    formats: ["image/avif", "image/webp"],
    // 90 for the about photo, which is already compressed by hand
    qualities: [75, 90],
  },
  experimental: {
    // One page of Tailwind CSS (~10KB): in the HTML it no longer blocks the
    // first paint behind extra requests
    inlineCss: true,
    agentFeedback: true,
  },
};

export default nextConfig;
