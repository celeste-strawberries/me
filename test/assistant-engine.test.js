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
  assert.match(answer("How can someone get in touch?", content).text, /ahmedridha\.lazhari@esprit\.tn/);
});

test("Chloe handles greetings and declines to invent unlisted facts", () => {
  assert.equal(answer("hello", content).text, content.assistant.messages.greeting);
  assert.equal(answer("What is Ahmed's favorite movie?", content).text, content.assistant.messages.fallback);
  assert.equal(answer("   ", content).text, content.assistant.messages.empty);
});
