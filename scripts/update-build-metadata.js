const fs = require("fs");
const path = require("path");
const portfolio = require("../src/data/portfolio.json");

const indexPath = path.resolve(__dirname, "..", "build", "index.html");
const manifestPath = path.resolve(__dirname, "..", "build", "manifest.json");
const escapeAttribute = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

function replaceMetaContent(html, attribute, key, value) {
  const pattern = new RegExp(
    `(<meta\\s+${attribute}="${key}"\\s+content=")[^"]*(")`,
    "i"
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing metadata element: ${attribute}="${key}"`);
  }
  return html.replace(pattern, (_match, prefix, suffix) => {
    return `${prefix}${escapeAttribute(value)}${suffix}`;
  });
}

let html = fs.readFileSync(indexPath, "utf8");
const titlePattern = /<title>[^<]*<\/title>/i;
if (!titlePattern.test(html)) {
  throw new Error("Missing document title");
}
html = html.replace(titlePattern, `<title>${escapeAttribute(portfolio.site.title)}</title>`);

const previewImage = new URL(portfolio.site.previewImage, portfolio.site.url).href;
const metadata = [
  ["name", "description", portfolio.site.description],
  ["itemprop", "name", portfolio.site.title],
  ["itemprop", "description", portfolio.site.description],
  ["itemprop", "image", previewImage],
  ["property", "og:url", portfolio.site.url],
  ["property", "og:type", portfolio.site.openGraphType],
  ["property", "og:title", portfolio.site.title],
  ["property", "og:description", portfolio.site.description],
  ["property", "og:image", previewImage],
  ["name", "twitter:card", portfolio.site.twitterCard],
  ["name", "twitter:title", portfolio.site.title],
  ["name", "twitter:description", portfolio.site.description],
  ["name", "twitter:image", previewImage],
  ["name", "theme-color", portfolio.site.themeColor],
];

metadata.forEach(([attribute, key, value]) => {
  html = replaceMetaContent(html, attribute, key, value);
});
html = html.replace(
  /<html(\s+lang=")[^"]*(")/i,
  (_match, prefix, suffix) =>
    `<html${prefix}${escapeAttribute(portfolio.site.language)}${suffix}`
);

fs.writeFileSync(indexPath, html);
fs.writeFileSync(
  manifestPath,
  `${JSON.stringify(
    {
      short_name: portfolio.profile.initials,
      name: portfolio.site.title,
      icons: [{ src: previewImage, type: "image/png" }],
      start_url: portfolio.site.url,
      display: portfolio.site.manifestDisplay,
      theme_color: portfolio.site.themeColor,
      background_color: portfolio.site.backgroundColor,
    },
    null,
    2
  )}\n`
);
