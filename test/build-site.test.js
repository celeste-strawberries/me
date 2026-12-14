const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { PDFDocument } = require("pdf-lib");
const { assertContent, buildSite, createCv } = require("../scripts/build-site");

const root = path.resolve(__dirname, "..");
const content = JSON.parse(fs.readFileSync(path.join(root, "site", "content.json"), "utf8"));
const templateIcons = [
  "bubble.svg",
  "butterfly.svg",
  "camera.svg",
  "eye.svg",
  "justice.svg",
  "key.svg",
  "lighthouse.svg",
  "polaroid.svg",
  "rewind_swirl.svg",
  "sablier.svg",
];

test("portfolio data has the sections required by the site and CV", () => {
  assert.doesNotThrow(() => assertContent(content));
  assert.throws(() => assertContent({
    ...content,
    work: { ...content.work, cases: [] },
  }), /at least one project/);
});

test("portfolio copy stays emoji-free and avoids first-person statements", () => {
  const copy = JSON.stringify(content);
  assert.doesNotMatch(copy, /\bI\b/);
  assert.doesNotMatch(copy, /\p{Extended_Pictographic}/u);
});

test("site build renders metadata, preserves the portrait, and creates a valid CV", async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-site-test-"));
  const outputDir = path.join(tempDir, "build");

  try {
    await buildSite(outputDir);
    const html = fs.readFileSync(path.join(outputDir, "index.html"), "utf8");
    const app = fs.readFileSync(path.join(outputDir, "app.js"), "utf8");
    const favicon = fs.readFileSync(path.join(outputDir, "favicon.svg"), "utf8");
    const builtIcons = fs.readdirSync(path.join(outputDir, "icons")).sort();
    const pdf = fs.readFileSync(path.join(outputDir, content.cv.filename));
    const pdfDocument = await PDFDocument.load(pdf);
    const sourcePortrait = fs.readFileSync(path.join(root, "site", content.profile.portrait.src));
    const builtPortrait = fs.readFileSync(path.join(outputDir, content.profile.portrait.src));

    assert.ok(html.includes(`<title>${content.site.name} | ${content.site.titleSuffix}</title>`));
    assert.ok(html.includes(`<html lang="${content.site.language}"`));
    assert.ok(html.includes(`role="status">${content.site.loadingLabel}</p>`));
    assert.ok(html.includes('rel="icon" type="image/svg+xml" href="favicon.svg"'));
    assert.match(favicon, /<svg/);
    assert.deepEqual(builtIcons, templateIcons.slice().sort());
    assert.doesNotMatch(`${html}\n${app}`, /\{\{SITE_|claude|guestbook/i);
    assert.equal(pdf.subarray(0, 5).toString("ascii"), "%PDF-");
    assert.ok(pdfDocument.getPageCount() >= 1);
    assert.deepEqual(builtPortrait, sourcePortrait);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("CV output changes when profile content changes", async () => {
  const original = await createCv(content);
  const updatedContent = structuredClone(content);
  updatedContent.profile.name = "Updated Profile Name";
  const updated = await createCv(updatedContent);

  assert.notDeepEqual(updated, original);
});
