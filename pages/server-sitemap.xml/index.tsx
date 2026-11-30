import type { GetServerSideProps } from "next";
import { getSitemapPosts } from "@/libs/wordpress";

const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.gshomesolutions.com.br"
).replace(/\/$/, "");

function escapeXml(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  try {
    const posts = await getSitemapPosts();
    const entries = posts.map(({ slug, modified_gmt }) => {
      const url = new URL(`/blog/${slug}`, siteUrl).href;
      const modified = modified_gmt ? Date.parse(`${modified_gmt}Z`) : NaN;
      const lastmod = Number.isFinite(modified)
        ? `<lastmod>${new Date(modified).toISOString()}</lastmod>`
        : "";
      return `  <url><loc>${escapeXml(url)}</loc>${lastmod}</url>`;
    });

    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=60");
    res.end(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        ...entries,
        "</urlset>",
      ].join("\n"),
    );
  } catch (error) {
    console.error("Falha ao gerar sitemap do blog:", error);
    res.statusCode = 503;
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("Retry-After", "60");
    res.end("Sitemap do blog temporariamente indisponível.");
  }
  return { props: {} };
};

export default function ServerSitemap() {
  return null;
}
