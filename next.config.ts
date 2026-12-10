import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  eslint: {
    ignoreDuringBuilds: true,
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return [
      // Retired pages from the in-person club era. 301 so old links keep
      // working instead of hitting a 404.
      {
        source: "/clases-de-ingles-en-tehuacan",
        destination: "/",
        permanent: true,
      },
      {
        source: "/club-de-conversacion-en-ingles-tehuacan",
        destination: "/",
        permanent: true,
      },
      {
        source: "/perder-el-miedo-a-hablar-ingles",
        destination: "/",
        permanent: true,
      },
      {
        source: "/clases-de-ingles-experiencias",
        destination: "/",
        permanent: true,
      },
      // The teacher/student tools now live outside the public website.
      {
        source: "/teacher/:path*",
        destination: "/",
        permanent: true,
      },
      {
        source: "/q/:path*",
        destination: "/",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
