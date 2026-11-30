import type { NextConfig } from "next";

/**
 * STATIC_PREVIEW=true builds a plain HTML export for GitHub Pages
 * (see .github/workflows/pages.yml). It is a look-and-feel preview only:
 * Pages cannot run /api/lead, so the form does not deliver leads there.
 */
const staticPreview = process.env.STATIC_PREVIEW === "true";

const nextConfig: NextConfig = {
  // Both rely on a server, which a static export does not have.
  cacheComponents: !staticPreview,
  partialPrefetching: !staticPreview,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  ...(staticPreview && {
    output: "export",
    // Project sites are served from /<repo-name>.
    basePath: process.env.PAGES_BASE_PATH ?? "",
    images: { unoptimized: true },
    env: { NEXT_PUBLIC_STATIC_PREVIEW: "true" },
  }),
};

export default nextConfig;
