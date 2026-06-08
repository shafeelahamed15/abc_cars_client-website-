import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — outputs a plain HTML/CSS/JS site to `out/` for hosting
  // on Cloudflare Pages (or any static host). The site uses <img> tags, so no
  // image optimization server is needed.
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
