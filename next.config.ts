import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const nextConfig: NextConfig = {
  // Website là file tĩnh, không có server runtime (D08).
  output: "export",
  // Static export không có bộ tối ưu ảnh của Next.js. Ảnh được tối ưu trước khi build.
  images: { unoptimized: true },
  // Có nhiều root layout nên 404 chung cần một file riêng ngoài layout.
  experimental: { globalNotFound: true },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
