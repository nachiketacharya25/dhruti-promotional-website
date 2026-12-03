import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Static export: the site is served by nginx from `out/` with no Node runtime.
  output: 'export',
  images: { unoptimized: true },
  // Emits `about/index.html` rather than `about.html`, which pairs cleanly with
  // nginx `try_files $uri $uri/ =404`.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
