import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const localDevelopment = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    pageExtensions: localDevelopment
      ? ["draft.tsx", "draft.ts", "tsx", "ts", "jsx", "js"]
      : ["tsx", "ts", "jsx", "js"],
    async headers() {
      return [
        { source: "/hp2/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] },
      ];
    },
    async redirects() {
      return [
        { source: "/hp1/:path*", destination: "/:path*", permanent: true },
        ...(localDevelopment ? [
          { source: "/platform/:path*", destination: "/hp2/platform/:path*", permanent: false },
          { source: "/for/:path*", destination: "/hp2/for/:path*", permanent: false },
          { source: "/feed.xml", destination: "/hp2/feed.xml", permanent: false },
        ] : []),
      ];
    },
  };
}
