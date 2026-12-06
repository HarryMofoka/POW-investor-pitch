import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { computeExecutionScore } from "../src/powDemo.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, "..");

const html = fs.readFileSync(path.join(rootDir, "index.html"), "utf8");
const css = fs.readFileSync(path.join(rootDir, "css/enhancements.css"), "utf8");

test("duplicate .github/workflows/index.html is removed and Pages workflow scopes _site", () => {
  assert.equal(fs.existsSync(path.join(rootDir, ".github/workflows/index.html")), false);
  const yml = fs.readFileSync(path.join(rootDir, ".github/workflows/static.yml"), "utf8");
  assert.ok(yml.includes('path: "_site"'));
});

test("index.html has semantic h1, SEO metadata, noscript fallback, and valid PostgreSQL CTE", () => {
  assert.ok(html.includes("<h1"));
  assert.ok(html.includes('meta name="description"'));
  assert.ok(html.includes("fonts.gstatic.com"));
  assert.ok(html.includes("<noscript>"));
  assert.equal(html.includes("FROM developer_scores"), false);
  assert.ok(css.includes("@media print"));
  assert.ok(css.includes("prefers-reduced-motion"));
});

test("computeExecutionScore computes weighted composite score and tier", () => {
  const high = computeExecutionScore({ velocity: 95, complexity: 92, consistency: 90, reliability: 94, breadth: 88 });
  assert.ok(high.score >= 90);
  assert.match(high.tier, /Top 1%/);
});
