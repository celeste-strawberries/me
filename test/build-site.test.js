const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { PDFDocument } = require("pdf-lib");
const { assertContent, buildSite, createCv } = require("../scripts/build-site");

const root = path.resolve(__dirname, "..");
const content = JSON.parse(fs.readFileSync(path.join(root, "portfolio-site", "content.json"), "utf8"));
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

test("portfolio data has the sections required by the page and generated CV", () => {
  assert.doesNotThrow(() => assertContent(content));
  assert.throws(() => assertContent({
    ...content,
    work: { ...content.work, cases: [] },
  }), /required profile or section data/);
});

test("portfolio copy is emoji-free and avoids first-person statements and placeholders", () => {
  const copy = JSON.stringify(content).replaceAll("assets/me.png", "");
  assert.doesNotMatch(copy, /\bI\b|\bmy\b|\bme\b|\bmine\b/i);
  assert.doesNotMatch(copy, /\p{Extended_Pictographic}/u);
  assert.doesNotMatch(copy, /photo placeholders|placeholder frames|Photo [1-6]/i);
});

test("site build publishes the supplied page, portrait, icons, and a valid generated CV", async () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "portfolio-site-test-"));
  const outputDir = path.join(tempDir, "build");

  try {
    await buildSite(outputDir);
    const html = fs.readFileSync(path.join(outputDir, "index.html"), "utf8");
    const publishedContent = JSON.parse(fs.readFileSync(path.join(outputDir, "content.json"), "utf8"));
    const builtIcons = fs.readdirSync(path.join(outputDir, "icons")).sort();
    const pdf = fs.readFileSync(path.join(outputDir, content.cv.filename));
    const pdfDocument = await PDFDocument.load(pdf);
    const sourcePortrait = fs.readFileSync(path.join(root, "portfolio-site", content.home.portrait.src));
    const builtPortrait = fs.readFileSync(path.join(outputDir, content.home.portrait.src));

    assert.ok(html.includes(`<title>${content.site.name} | ${content.site.titleSuffix}</title>`));
    assert.ok(html.includes(`<meta name="description" content="${content.site.description}">`));
    assert.ok(html.includes(`<html lang="${content.site.language}"`));
    assert.ok(html.includes('class="grain"'));
    assert.ok(html.includes('class="burn"'));
    assert.ok(html.includes(`"title":"${content.frames.title}"`));
    assert.match(html, /background:var\(--art\) center\/cover no-repeat/);
    assert.doesNotMatch(html, /\{\{SITE_[^}]+\}\}/);
    assert.deepEqual(builtIcons, templateIcons.slice().sort());
    assert.deepEqual(publishedContent, content);
    assert.equal(pdf.subarray(0, 5).toString("ascii"), "%PDF-");
    assert.ok(pdfDocument.getPageCount() >= 1);
    assert.deepEqual(builtPortrait, sourcePortrait);
    assert.equal(fs.existsSync(path.join(outputDir, "DEV_GUIDE.md")), false);
    assert.equal(fs.existsSync(path.join(outputDir, "build.py")), false);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("generated CV changes when profile content changes", async () => {
  const original = await createCv(content);
  const updatedContent = structuredClone(content);
  updatedContent.home.name = "Updated Profile Name";
  const updated = await createCv(updatedContent);

  assert.notDeepEqual(updated, original);
});
