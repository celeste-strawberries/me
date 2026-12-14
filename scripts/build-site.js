const fs = require("node:fs");
const path = require("node:path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "portfolio-site");

function htmlText(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function assertContent(content) {
  const requiredText = [
    content.site?.name,
    content.site?.titleSuffix,
    content.site?.description,
    content.site?.language,
    content.home?.name,
    content.home?.role?.before,
    content.home?.role?.highlight,
    content.home?.role?.after,
    content.home?.portrait?.alt,
    content.home?.portrait?.caption,
    content.home?.portrait?.src,
    content.home?.about?.title,
    content.contact?.email,
    content.contact?.github?.url,
    content.cv?.filename,
    content.cv?.downloadName,
    ...["profile", "education", "projects", "skills", "languages", "certifications"]
      .map((key) => content.cv?.sectionHeadings?.[key]),
    content.cv?.labels?.technologies,
  ];
  if (requiredText.some((value) => typeof value !== "string" || value.trim() === "")) {
    throw new Error("Portfolio content is missing required profile or section data.");
  }

  const requiredLists = [
    content.site?.nav,
    content.home?.buttons,
    content.home?.about?.paragraphs,
    content.home?.principles?.items,
    content.work?.cases,
    content.experience?.steps,
    content.skills?.groups,
    content.frames?.items,
    content.cv?.languages,
  ];
  if (requiredLists.some((items) => !Array.isArray(items) || items.length === 0)) {
    throw new Error("Portfolio content is missing required profile or section data.");
  }

  for (const group of content.skills.groups) {
    if (!Array.isArray(group.tags) || group.tags.length === 0) {
      throw new Error(`Skill group is missing tags: ${group.title}`);
    }
    for (const skill of group.tags) {
      const iconPath = content.skills.icons?.[skill];
      if (typeof iconPath !== "string" || !/^icons\/skills\/[a-zA-Z0-9._-]+\.svg$/.test(iconPath)) {
        throw new Error(`Skill is missing a local logo mapping: ${skill}`);
      }
      const resolvedIconPath = path.resolve(sourceDir, iconPath);
      if (!resolvedIconPath.startsWith(`${sourceDir}${path.sep}`) || !fs.existsSync(resolvedIconPath)) {
        throw new Error(`Skill logo does not exist inside portfolio-site/: ${iconPath}`);
      }
    }
  }

  const supabase = content.guestbook?.supabase;
  if (!supabase || typeof supabase.url !== "string" || typeof supabase.publishableKey !== "string") {
    throw new Error("Guestbook content must include Supabase URL and publishable-key fields.");
  }
  const supabaseUrl = supabase.url.trim();
  const publishableKey = supabase.publishableKey.trim();
  if (Boolean(supabaseUrl) !== Boolean(publishableKey)) {
    throw new Error("Configure both the Supabase URL and publishable key, or leave both empty.");
  }
  if (publishableKey.startsWith("sb_secret_") || publishableKey === "service_role") {
    throw new Error("A Supabase secret/service-role key must never be published in the portfolio.");
  }
  if (supabaseUrl) {
    let parsedUrl;
    try {
      parsedUrl = new URL(supabaseUrl);
    } catch {
      throw new Error("The Supabase guestbook URL is invalid.");
    }
    if (parsedUrl.protocol !== "https:" && !["localhost", "127.0.0.1"].includes(parsedUrl.hostname)) {
      throw new Error("The Supabase guestbook URL must use HTTPS.");
    }
  }

  const projectIds = new Set();
  for (const project of content.work.cases) {
    if (!project.id || projectIds.has(project.id) || !project.title || !project.summary ||
        !project.stack || !Array.isArray(project.approach) || project.approach.length === 0 ||
        !Array.isArray(project.tags) || (project.github && !/^https:\/\//.test(project.github))) {
      throw new Error("Each project must have a unique ID and descriptive content.");
    }
    projectIds.add(project.id);
  }

  if (!/^[a-zA-Z0-9._-]+\.pdf$/.test(content.cv.filename) ||
      !/^[a-zA-Z0-9._-]+\.pdf$/.test(content.cv.downloadName)) {
    throw new Error("CV filenames must be plain PDF filenames.");
  }
  if (content.cv.filename !== content.home.buttons.find((button) => button.action === "downloadCV")?.file ||
      content.cv.downloadName !== content.home.buttons.find((button) => button.action === "downloadCV")?.filename) {
    throw new Error("CV download details must match the portfolio download button.");
  }
  if (!/^[a-z]{2}(?:-[A-Z]{2})?$/.test(content.site.language)) {
    throw new Error("Site language must be a valid language tag.");
  }

  const portraitPath = path.resolve(sourceDir, content.home.portrait.src);
  if (!portraitPath.startsWith(`${sourceDir}${path.sep}`) || !fs.existsSync(portraitPath)) {
    throw new Error(`Profile portrait does not exist inside portfolio-site/: ${content.home.portrait.src}`);
  }
}

function pdfText(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/[^\x20-\x7E]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

async function createCv(content) {
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const pageSize = [595.28, 841.89];
  const left = 48;
  const right = pageSize[0] - 48;
  const width = right - left;
  const accent = rgb(0.78, 0.43, 0.16);
  const ink = rgb(0.13, 0.16, 0.17);
  const muted = rgb(0.34, 0.38, 0.38);
  let page;
  let y;

  const newPage = () => {
    page = document.addPage(pageSize);
    y = pageSize[1] - 48;
    return page;
  };
  const ensureSpace = (height) => {
    if (!page || y - height < 48) newPage();
  };
  const drawLine = (text, { size = 10, font = regular, color = ink, indent = 0, gap = 4 } = {}) => {
    const clean = pdfText(text);
    const words = clean.split(" ");
    const lines = [];
    let line = "";
    for (const word of words) {
      const candidate = line ? `${line} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) > width - indent && line) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    }
    if (line) lines.push(line);
    for (const part of lines) {
      ensureSpace(size + gap);
      page.drawText(part, { x: left + indent, y, size, font, color });
      y -= size + gap;
    }
  };
  const heading = (label) => {
    ensureSpace(28);
    y -= 10;
    page.drawText(pdfText(label).toUpperCase(), { x: left, y, size: 10, font: bold, color: accent });
    y -= 7;
    page.drawLine({ start: { x: left, y }, end: { x: right, y }, thickness: 0.6, color: accent });
    y -= 14;
  };

  newPage();
  page.drawText(pdfText(content.home.name), { x: left, y, size: 25, font: bold, color: ink });
  y -= 34;
  const role = content.home.role;
  drawLine(`${role.before} ${role.highlight} ${role.after}`, { size: 10, font: bold, color: accent, gap: 7 });
  drawLine(`${content.contact.email} | ${content.contact.github.url}`, { size: 9, color: muted, gap: 5 });

  heading(content.cv.sectionHeadings.profile);
  drawLine(content.home.about.title, { font: bold, size: 11, gap: 5 });
  for (const paragraph of content.home.about.paragraphs) drawLine(paragraph, { size: 9, gap: 5 });

  heading(content.cv.sectionHeadings.education);
  for (const step of content.experience.steps) {
    drawLine(`${step.when} | ${step.title}`, { font: bold, size: 10, gap: 3 });
    drawLine(step.org, { size: 9, color: muted, gap: 3 });
    for (const bullet of step.bullets || []) drawLine(`- ${bullet}`, { size: 9, indent: 10, gap: 3 });
    if (step.choice) drawLine(step.choice, { size: 9, indent: 10, gap: 4 });
    y -= 3;
  }

  heading(content.cv.sectionHeadings.projects);
  for (const project of content.work.cases) {
    drawLine(project.title, { font: bold, size: 10, gap: 3 });
    drawLine(project.summary, { size: 9, gap: 3 });
    drawLine(`${content.cv.labels.technologies}: ${project.stack}`, { size: 8, color: muted, gap: 8 });
  }

  heading(content.cv.sectionHeadings.skills);
  for (const group of content.skills.groups) {
    drawLine(`${group.title}: ${group.tags.join(", ")}`, { size: 8.5, gap: 5 });
  }

  heading(content.cv.sectionHeadings.languages);
  drawLine(content.cv.languages.map((language) => `${language.name} (${language.level})`).join(" | "));

  const certifications = content.certifications?.items || [];
  if (certifications.length) {
    heading(content.cv.sectionHeadings.certifications);
    for (const item of certifications) {
      drawLine(item.name, { font: bold, size: 10, gap: 3 });
      drawLine([item.issuer, item.date].filter(Boolean).join(" | "), { size: 9, color: muted });
    }
  }

  const pages = document.getPages();
  pages.forEach((currentPage, index) => {
    currentPage.drawText(`${index + 1} / ${pages.length}`, {
      x: right - 34,
      y: 28,
      size: 8,
      font: regular,
      color: muted,
    });
  });
  return document.save();
}

async function buildSite(outputDir = path.join(root, "build")) {
  const content = JSON.parse(fs.readFileSync(path.join(sourceDir, "content.json"), "utf8"));
  assertContent(content);

  fs.rmSync(outputDir, { recursive: true, force: true });
  fs.mkdirSync(outputDir, { recursive: true });
  fs.copyFileSync(path.join(sourceDir, "index.html"), path.join(outputDir, "index.html"));
  fs.copyFileSync(path.join(sourceDir, "content.json"), path.join(outputDir, "content.json"));
  fs.copyFileSync(path.join(sourceDir, "assistant-engine.js"), path.join(outputDir, "assistant-engine.js"));
  fs.copyFileSync(path.join(sourceDir, "guestbook-client.js"), path.join(outputDir, "guestbook-client.js"));
  fs.copyFileSync(
    path.join(root, "node_modules", "@supabase", "supabase-js", "dist", "umd", "supabase.js"),
    path.join(outputDir, "supabase-js.js"),
  );
  fs.copyFileSync(
    path.join(root, "node_modules", "@supabase", "supabase-js", "LICENSE"),
    path.join(outputDir, "SUPABASE-JS-LICENSE.txt"),
  );
  fs.cpSync(path.join(sourceDir, "icons"), path.join(outputDir, "icons"), { recursive: true });
  fs.cpSync(path.join(sourceDir, "assets"), path.join(outputDir, "assets"), { recursive: true });

  const indexPath = path.join(outputDir, "index.html");
  let html = fs.readFileSync(indexPath, "utf8")
    .replace("{{SITE_TITLE}}", htmlText(`${content.site.name} | ${content.site.titleSuffix}`))
    .replace("{{SITE_DESCRIPTION}}", htmlText(content.site.description))
    .replace(/<html lang="[^"]*"/, `<html lang="${htmlText(content.site.language)}"`);
  const embeddedContent = JSON.stringify(content).replace(/</g, "\\u003c");
  const embeddedScript = `<script type="application/json" id="embedded-content">${embeddedContent}</script>`;
  html = html.replace(
    /<script type="application\/json" id="embedded-content">[\s\S]*?<\/script>/,
    embeddedScript,
  );
  if (html.includes("{{SITE_") || !html.includes(embeddedScript)) {
    throw new Error("Could not render portfolio metadata and embedded content.");
  }
  fs.writeFileSync(indexPath, html);
  fs.writeFileSync(path.join(outputDir, content.cv.filename), await createCv(content));
}

if (require.main === module) {
  buildSite().catch((error) => {
    console.error("Portfolio build failed:", error);
    process.exitCode = 1;
  });
}

module.exports = { assertContent, buildSite, createCv };
