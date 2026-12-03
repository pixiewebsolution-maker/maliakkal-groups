import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com", pathname: "/**" },
    ],
  },
  // Send links from the old bossofindia.com pages to their new homes.
  async redirects() {
    return [
      { source: "/water-project/:id*", destination: "/projects/water", permanent: true },
      { source: "/iboi-water-filter-plant/:id*", destination: "/projects/water-filter-plant", permanent: true },
      { source: "/iwater-filter-boss-of-india/:id*", destination: "/projects/water-filter-plant", permanent: true },
      { source: "/registration-portal/:id+", destination: "/registration-portal", permanent: true },
      { source: "/get-involved", destination: "/registration-portal", permanent: true },
      { source: "/downloads/:id+", destination: "/downloads", permanent: true },
      { source: "/payments/:id*", destination: "/donate", permanent: true },
      { source: "/contact-us/:id*", destination: "/contact", permanent: true },
      { source: "/about-us/:id*", destination: "/about", permanent: true },
      // ":id+" where the new path shares the old prefix, so /careers itself does not loop.
      { source: "/careers/:id+", destination: "/careers", permanent: true },
      { source: "/faq/:id+", destination: "/faq", permanent: true },
      { source: "/boss-of-india-pharmacy-&-healthcare/:id*", destination: "/healthcare", permanent: true },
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
