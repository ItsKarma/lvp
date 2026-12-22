import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Let browsers and Vercel reuse resized images for 31 days instead of re-checking every visit.
    minimumCacheTTL: 2678400,
    // Pull Wall photos live in Vercel Blob.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  async headers() {
    return [
      // Keep the Pull Wall review page out of search without naming it in robots.txt.
      { source: "/pulls/review", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // Internal creative assets and printable flyers: keep them out of search results.
      { source: "/assets", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/assets/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    return [
      // Friendly aliases people may type or that we may print on flyers and ads.
      // The skill game page was retired; send its old URLs (still in Google) to the host page.
      { source: "/skill-games", destination: "/host-a-machine", permanent: true },
      { source: "/skill-game", destination: "/host-a-machine", permanent: true },
      { source: "/replace-skill-games", destination: "/host-a-machine", permanent: true },
      { source: "/skill-game-replacement", destination: "/host-a-machine", permanent: true },
      { source: "/host", destination: "/host-a-machine", permanent: true },
      { source: "/find-a-machine", destination: "/locations", permanent: true },
      { source: "/pokemon", destination: "/", permanent: true },
    ];
  },
};

export default nextConfig;
