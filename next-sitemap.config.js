const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.gshomesolutions.com.br"
).replace(/\/$/, "");

module.exports = {
  siteUrl,
  generateRobotsTxt: true,
  exclude: ["/server-sitemap.xml", "/admin", "/embreve", "/blog/*"],
  transform: async (_config, path) => ({ loc: path }),
  robotsTxtOptions: {
    policies: [{ userAgent: "*", allow: "/", disallow: "/admin" }],
    additionalSitemaps: [`${siteUrl}/server-sitemap.xml`],
  },
  sitemapSize: 5000,
};
