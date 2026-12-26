import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // Self-hosted on DigitalOcean: a small server bundle for the Docker image.
  output: "standalone",
  experimental: {
    // Tender applications carry an EMD proof and up to 5 documents of 10 MB each.
    serverActions: { bodySizeLimit: "70mb" },
    // src/proxy.ts also runs on /portal and /admin, where documents are uploaded.
    proxyClientMaxBodySize: "70mb",
  },
  // Images never go through Vercel's on-demand optimiser (it has a monthly cap):
  // Unsplash resizes its own photos, and our images are pre-built WebP files.
  // See src/lib/image-loader.ts and scripts/optimize-images.mjs.
  images: {
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
    deviceSizes: [640, 828, 1080, 1280, 1920],
    imageSizes: [256, 384],
    qualities: [80, 90],
  },
  // Pre-built images rarely change, so browsers keep them for a week instead of re-checking on every visit.
  async headers() {
    return [
      {
        source: "/images/opt/:file*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  // Send links from the old bossofindia.com pages to their new homes.
  async redirects() {
    return [
      // The old electricity and water page is now two pages, Power and Water, both listed on /tenders.
      { source: "/tenders/electricity-and-water", destination: "/tenders", permanent: true },
      { source: "/water-project/:id*", destination: "/projects/water", permanent: true },
      { source: "/iboi-water-filter-plant/:id*", destination: "/projects/water", permanent: true },
      { source: "/iwater-filter-boss-of-india/:id*", destination: "/projects/water", permanent: true },
      // The filter plant and the pharmacy are no longer offered.
      { source: "/projects/water-filter-plant", destination: "/projects/water", permanent: true },
      { source: "/healthcare", destination: "/", permanent: true },
      // The online shop is closed.
      { source: "/shop", destination: "/projects", permanent: true },
      { source: "/cart", destination: "/projects", permanent: true },
      { source: "/wishlist", destination: "/projects", permanent: true },
      { source: "/track-order", destination: "/contact", permanent: true },
      // The old Advisory Board page, then any other old page (they all start with "page-").
      { source: "/registration-portal/page-33814329", destination: "/registration-portal/advisory-board", permanent: true },
      { source: "/registration-portal/:id(page-.*)", destination: "/registration-portal", permanent: true },
      { source: "/get-involved", destination: "/registration-portal", permanent: true },
      { source: "/downloads/:id+", destination: "/downloads", permanent: true },
      { source: "/payments/:id*", destination: "/donate", permanent: true },
      { source: "/contact-us/:id*", destination: "/contact", permanent: true },
      { source: "/about-us/:id*", destination: "/about", permanent: true },
      // Careers is no longer offered.
      { source: "/careers/:id*", destination: "/", permanent: true },
      { source: "/faq/:id+", destination: "/faq", permanent: true },
      { source: "/boss-of-india-pharmacy-&-healthcare/:id*", destination: "/", permanent: true },
      { source: "/product-registration-and-service/:id*", destination: "/service", permanent: true },
      { source: "/feedbacksuggestioncomplaint/:id*", destination: "/feedback", permanent: true },
      { source: "/privacy-policy/:id*", destination: "/privacy", permanent: true },
      { source: "/terms-of-service/:id*", destination: "/terms", permanent: true },
      { source: "/iboi-agro/:id*", destination: "/agriboi", permanent: true },
      { source: "/iboi-home/:id*", destination: "/homeboi", permanent: true },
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
