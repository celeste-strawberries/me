const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const { answer } = require("../portfolio-site/assistant-engine");

const root = path.resolve(__dirname, "..");
const content = JSON.parse(fs.readFileSync(path.join(root, "portfolio-site", "content.json"), "utf8"));

test("Chloe answers from project data and carries project context into follow-ups", () => {
  const projectAnswer = answer("What is White-hat?", content);
  assert.equal(projectAnswer.projectId, "whitehat");
  assert.match(projectAnswer.text, /local LLM agent harness/i);

  const stackAnswer = answer("What's the stack?", content, projectAnswer.projectId);
  assert.match(stackAnswer.text, /Rust, Axum, Tokio, SQLite/i);
});

test("Chloe answers skill and contact questions from portfolio data", () => {
  assert.match(answer("Where is FastAPI listed?", content).text, /Backend and APIs/);
  const contact = answer("How can someone get in touch?", content).text;
  assert.match(contact, /ahmedridha\.lazhari@esprit\.tn/);
  assert.match(contact, /linkedin\.com\/in\/ahmed-ridha-lazhari-083214394/);
});

test("Chloe recognizes natural study questions and identifies Ahmed from profile facts", () => {
  const study = answer("Where is Ahmed studying?", content);
  assert.match(study.text, /ESPRIT, Tunisia/);
  assert.doesNotMatch(study.text, /KIZUNA|hackathon|not in the portfolio data/i);
  assert.match(answer("Who is Ahmed?", content).text, /third-year engineering student at ESPRIT/i);
});

test("Chloe handles greetings and declines to invent unlisted facts", () => {
  assert.equal(answer("hello", content).text, content.assistant.messages.greeting);
  assert.equal(answer("What is Ahmed's favorite movie?", content).text, content.assistant.messages.fallback);
  assert.equal(answer("   ", content).text, content.assistant.messages.empty);
});
