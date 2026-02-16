import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'media.ray-ban.com',
        port: '',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
