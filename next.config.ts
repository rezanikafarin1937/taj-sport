
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: '@use "@/styles/variables" as *;',
  },

  output: "export",

  basePath: "/taj-sport",

  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tajsportss.ir",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },

  trailingSlash: true,
};

export default nextConfig;
