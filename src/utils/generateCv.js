const PAGE_WIDTH = 612;
const PAGE_HEIGHT = 792;
const MARGIN = 48;

function toPdfText(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/[·•]/g, " | ")
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function wrapText(text, font, fontSize, maxWidth) {
  const words = toPdfText(text).split(" ");
  const lines = [];
  let line = "";

  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (line && font.widthOfTextAtSize(candidate, fontSize) > maxWidth) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  });

  if (line) {
    lines.push(line);
  }
  return lines;
}

async function generateCv(portfolio) {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const document = await PDFDocument.create();
  const regular = await document.embedFont(StandardFonts.Helvetica);
  const bold = await document.embedFont(StandardFonts.HelveticaBold);
  const accent = rgb(0.55, 0.24, 0.76);
  const ink = rgb(0.13, 0.13, 0.17);
  let page = document.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
  let y = PAGE_HEIGHT - MARGIN;

  document.setTitle(portfolio.site.title);
  document.setAuthor(portfolio.profile.name);
  document.setSubject(portfolio.site.description);

  function ensureSpace(height) {
    if (y - height < MARGIN) {
      page = document.addPage([PAGE_WIDTH, PAGE_HEIGHT]);
      y = PAGE_HEIGHT - MARGIN;
    }
  }

  function drawText(text, { font = regular, size = 10, indent = 0, color = ink } = {}) {
    const lines = wrapText(text, font, size, PAGE_WIDTH - MARGIN * 2 - indent);
    lines.forEach((line) => {
      ensureSpace(size + 6);
      page.drawText(line, {
        x: MARGIN + indent,
        y,
        size,
        font,
        color,
      });
      y -= size + 5;
    });
  }

  function drawSection(title) {
    ensureSpace(28);
    y -= 3;
    drawText(title, { font: bold, size: 12, color: accent });
    y -= 5;
  }

  drawText(portfolio.profile.name, { font: bold, size: 22 });
  drawText(
    `${portfolio.profile.education.program} ${portfolio.cv.studentLabel}${portfolio.cv.contactSeparator}${portfolio.profile.education.location}`,
    { font: regular, size: 10 }
  );
  drawText(
    `${portfolio.profile.email}${portfolio.cv.contactSeparator}${portfolio.profile.githubUrl}`,
    { font: regular, size: 9 }
  );
  y -= 8;

  drawSection(portfolio.cv.sectionHeadings.profile);
  drawText(portfolio.profile.summary);

  drawSection(portfolio.cv.sectionHeadings.education);
  drawText(
    `${portfolio.profile.education.institution} - ${portfolio.profile.education.program}, ${portfolio.profile.education.location}`
  );
  drawText(
    `${portfolio.profile.education.year} ${portfolio.cv.academicYearLabel}${portfolio.cv.contactSeparator}${portfolio.cv.classLabel} ${portfolio.profile.education.class}`,
    { size: 9 }
  );

  drawSection(portfolio.cv.sectionHeadings.projects);
  portfolio.projects.items.forEach((project) => {
    drawText(`${project.title} - ${project.category}`, { font: bold });
    drawText(project.description, { indent: 10 });
    drawText(`${portfolio.cv.technologiesLabel}: ${project.techStack.join(", ")}`, {
      size: 9,
      indent: 10,
    });
    drawText(project.githubUrl, { size: 9, indent: 10, color: accent });
    y -= 4;
  });

  drawSection(portfolio.cv.sectionHeadings.skills);
  portfolio.skills.groups.forEach((group) => {
    drawText(`${group.title}: ${group.skills.join(", ")}`, { size: 9 });
  });
  drawText(`${portfolio.cv.toolsLabel}: ${portfolio.tools.join(", ")}`, { size: 9 });

  drawSection(portfolio.cv.sectionHeadings.languages);
  drawText(
    portfolio.profile.languages
      .map((language) => `${language.name} (${language.level})`)
      .join(", ")
  );

  if (portfolio.profile.hackathons.length > 0) {
    drawSection(portfolio.cv.sectionHeadings.hackathons);
    portfolio.profile.hackathons.forEach((event) => {
      drawText(`- ${event}`, { indent: 8 });
    });
  }

  return document.save();
}

export default generateCv;
