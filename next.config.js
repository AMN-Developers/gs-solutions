/** @type {import('next').NextConfig} */

const runtimeCaching = require("next-pwa/cache");
const withPWA = require("next-pwa")({
  dest: "public",
  register: true,
  skipWaiting: true,
  publicExcludes: ["!noprecache/**/*", "!robots.txt", "!sitemap*.xml"],
  runtimeCaching: [
    {
      urlPattern: ({ url, sameOrigin }) =>
        sameOrigin && /^\/(?:robots\.txt|(?:server-)?sitemap(?:-\d+)?\.xml)$/.test(url.pathname),
      handler: "NetworkOnly",
    },
    ...runtimeCaching,
  ],
  disable: process.env.NODE_ENV === "development",
});

module.exports = withPWA({
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "img.youtube.com",
      },
      {
        protocol: "https",
        hostname: "cms.gshomesolutions.com.br",
      },
    ],
  },
});
