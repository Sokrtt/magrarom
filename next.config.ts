import { products } from "./src/data/products.ts";
import type { NextConfig } from "next";

const config: NextConfig = {
  async redirects() {
    return products.map(({ id, slug }) => ({
      source: "/catalog/" + id,
      destination: "/catalog/" + slug,
      permanent: true,
    }));
  },
  output: "standalone",
  async headers() {
    return ["/demo/:path*", "/omsk/:path*", "/brand.png", "/omsk-centre.svg"].map(source => ({
      source,
      headers: [{ key: "Cache-Control", value: "private, max-age=3600, must-revalidate" }],
    }));
  },
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
