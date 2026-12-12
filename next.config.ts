import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    loader: "custom",
    loaderFile: "./lib/sanity-image-loader.ts",
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "videos.cortes.us",
          },
        ],
        destination: "https://www.youtube.com/@CortesArts/videos",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
