import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 768, 1024, 1280, 1536, 1920],
    imageSizes: [96, 128, 256, 384, 640],
  },
};

module.exports = {
  allowedDevOrigins: ['192.168.88.3'],        
}
export default nextConfig;
