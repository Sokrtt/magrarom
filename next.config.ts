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
  devIndicators: false,
  poweredByHeader: false,
};

export default config;
