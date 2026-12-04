
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    additionalData: '@use "@/styles/variables" as *;',
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "tajsportss.ir",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
