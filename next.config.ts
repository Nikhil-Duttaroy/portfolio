import type { NextConfig } from "next";

// Sent with every response. The site has no accounts and no forms that send
// anything, so this mostly keeps other sites from framing it or running
// plugins in it.
const SECURITY = {
  "Content-Security-Policy":
    "frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy":
    "camera=(), microphone=(), geolocation=(), browsing-topics=()",
};

const developing = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // `page.local.tsx` files only exist while developing. They are never part of
  // the site.
  pageExtensions: [...(developing ? ["local.tsx"] : []), "tsx", "ts"],
  poweredByHeader: false,
  // Next's own badge sat on the resume link. Errors still show without it.
  devIndicators: false,
  headers: () => [
    {
      source: "/:path*",
      headers: Object.entries(SECURITY).map(([key, value]) => ({ key, value })),
    },
  ],
};

export default nextConfig;
