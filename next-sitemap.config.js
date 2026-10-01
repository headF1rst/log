const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

// "/ko/post41" -> "2026-09-28" 형태로 포스트 작성일을 모은다
function collectPostDates() {
  const dates = {};
  const postsDir = path.join(process.cwd(), "_posts");
  const walk = (dir, lang) => {
    for (const name of fs.readdirSync(dir)) {
      if (name.startsWith(".") || name.startsWith("_")) continue;
      const fullPath = path.join(dir, name);
      if (fs.statSync(fullPath).isDirectory()) {
        walk(fullPath, lang);
      } else if (name.endsWith(".md")) {
        const { data } = matter(fs.readFileSync(fullPath, "utf8"));
        if (data.date) dates[`/${lang}/${name.replace(/\.md$/, "")}`] = data.date;
      }
    }
  };
  for (const lang of fs.readdirSync(postsDir)) {
    const langDir = path.join(postsDir, lang);
    if (!lang.startsWith("_") && fs.statSync(langDir).isDirectory()) walk(langDir, lang);
  }
  return dates;
}

const postDates = collectPostDates();

module.exports = {
  siteUrl: "https://headf1rst.github.io/log/",
  generateRobotsTxt: true,
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        disallow: ["/404"],
      },
      { userAgent: "*", allow: "/" },
    ],
    // server-sitemap.xml이 없는 경우 이 줄을 제거하세요
    // additionalSitemaps: [`https://headf1rst.github.io/TIL/server-sitemap.xml`],
  },
  // 사이트맵이 현재 날짜로 업데이트되도록 이 항목을 추가
  changefreq: 'daily',
  priority: 0.7,
  sitemapSize: 5000,
  // 루트(/)는 /ko/로 넘기는 리다이렉트 페이지라 사이트맵에서 뺀다
  exclude: ["/"],
  transform: async (config, loc) => {
    const date = postDates[loc.replace(/\/$/, "")];
    return {
      loc,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: date ? new Date(date).toISOString() : undefined,
    };
  },
};
