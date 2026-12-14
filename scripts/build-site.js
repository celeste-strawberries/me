const fs = require("node:fs");
const path = require("node:path");
const { PDFDocument, StandardFonts, rgb } = require("pdf-lib");

const root = path.resolve(__dirname, "..");
const sourceDir = path.join(root, "site");
const templateIconDir = path.join(root, "portfolio-site", "icons");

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
    content.site?.loadingLabel,
    content.site?.loadError,
    content.site?.brandIcon,
    content.site?.brandLabel,
    content.site?.navAriaLabel,
    content.profile?.name,
    content.profile?.email,
    content.profile?.education?.institution,
    content.profile?.portrait?.src,
    content.cv?.filename,
    content.cv?.downloadName,
    ...["profile", "education", "projects", "skills", "languages", "hackathons"]
      .map((key) => content.cv?.sectionHeadings?.[key]),
    content.cv?.labels?.student,
    content.cv?.labels?.class,
    content.cv?.labels?.technologies,
  ];
  if (requiredText.some((value) => typeof value !== "string" || value.trim() === "")) {
    throw new Error("Portfolio content is missing required profile or section data.");
  }
  if (!Array.isArray(content.work?.cases) || content.work.cases.length === 0) {
    throw new Error("Portfolio must contain at least one project.");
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
    content.profile?.languages,
    content.profile?.hackathons,
  ];
  if (requiredLists.some((items) => !Array.isArray(items) || items.length === 0)) {
    throw new Error("Portfolio content is missing required profile or section data.");
  }
  const projectIds = new Set();
  for (const project of content.work.cases) {
    if (!project.id || projectIds.has(project.id) || !project.title || !project.summary ||
        !project.stack || !Array.isArray(project.approach) || project.approach.length === 0 ||
        !Array.isArray(project.tags) || !/^https:\/\//.test(project.githubUrl)) {
      throw new Error("Each project must have a unique ID, descriptive content, tags, and an HTTPS source link.");
    }
    projectIds.add(project.id);
  }
  if (!/^[a-zA-Z0-9._-]+\.pdf$/.test(content.cv.filename) ||
      !/^[a-zA-Z0-9._-]+\.pdf$/.test(content.cv.downloadName)) {
    throw new Error("CV filenames must be plain PDF filenames.");
  }
  if (!/^[a-z]{2}(?:-[A-Z]{2})?$/.test(content.site.language)) {
    throw new Error("Site language must be a valid language tag.");
  }
  if (!/^[a-zA-Z0-9_-]+$/.test(content.site.brandIcon)) {
    throw new Error("Brand icon name must be a simple icon identifier.");
  }

  const portraitPath = path.resolve(sourceDir, content.profile.portrait.src);
  if (!portraitPath.startsWith(`${sourceDir}${path.sep}`) || !fs.existsSync(portraitPath)) {
    throw new Error(`Profile portrait does not exist inside site/: ${content.profile.portrait.src}`);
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
  page.drawText(pdfText(content.profile.name), { x: left, y, size: 25, font: bold, color: ink });
  y -= 34;
  page.drawText(pdfText(`${content.profile.education.program} ${content.cv.labels.student}`).toUpperCase(), { x: left, y, size: 10, font: bold, color: accent });
  y -= 20;
  drawLine(`${content.profile.email} | ${content.profile.githubUrl}`, { size: 9, color: muted, gap: 5 });
  drawLine(content.profile.summary, { size: 10, color: ink, gap: 5 });

  heading(content.cv.sectionHeadings.education);
  const education = content.profile.education;
  drawLine(`${education.program} | ${education.institution}`, { font: bold });
  drawLine(`${education.year} ${content.cv.labels.student}, ${content.cv.labels.class} ${education.class} | ${education.location}`, { color: muted });

  heading(content.cv.sectionHeadings.projects);
  for (const project of content.work.cases) {
    drawLine(project.title, { font: bold, size: 11, gap: 3 });
    drawLine(project.summary, { size: 9, gap: 3 });
    drawLine(`${content.cv.labels.technologies}: ${project.stack}`, { size: 8, color: muted, gap: 9 });
  }

  heading(content.cv.sectionHeadings.skills);
  for (const group of content.skills.groups) {
    drawLine(`${group.title}: ${group.tags.join(", ")}`, { size: 8.5, gap: 5 });
  }

  heading(content.cv.sectionHeadings.languages);
  drawLine(content.profile.languages.map((language) => `${language.name} (${language.level})`).join(" | "));

  heading(content.cv.sectionHeadings.hackathons);
  for (const event of content.profile.hackathons) {
    drawLine(`${event.name} | ${event.organizer} | ${event.when}`, { size: 9 });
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
  fs.cpSync(sourceDir, outputDir, { recursive: true });
  fs.cpSync(templateIconDir, path.join(outputDir, "icons"), { recursive: true });

  const indexPath = path.join(outputDir, "index.html");
  const html = fs.readFileSync(indexPath, "utf8")
    .replaceAll("{{SITE_NAME}}", htmlText(content.site.name))
    .replaceAll("{{SITE_TITLE_SUFFIX}}", htmlText(content.site.titleSuffix))
    .replaceAll("{{SITE_DESCRIPTION}}", htmlText(content.site.description))
    .replaceAll("{{SITE_LOADING_LABEL}}", htmlText(content.site.loadingLabel))
    .replace('<html lang="en"', `<html lang="${htmlText(content.site.language)}"`);
  if (html.includes("{{SITE_")) throw new Error("Unresolved site metadata placeholder.");
  fs.writeFileSync(indexPath, html);
  const appPath = path.join(outputDir, "app.js");
  const app = fs.readFileSync(appPath, "utf8")
    .replace("{{SITE_LOAD_ERROR}}", JSON.stringify(content.site.loadError).replace(/</g, "\\u003c"));
  if (app.includes("{{SITE_")) throw new Error("Unresolved site application placeholder.");
  fs.writeFileSync(appPath, app);
  fs.writeFileSync(path.join(outputDir, content.cv.filename), await createCv(content));
}

if (require.main === module) {
  buildSite().catch((error) => {
    console.error("Portfolio build failed:", error);
    process.exitCode = 1;
  });
}

module.exports = { assertContent, buildSite, createCv };
