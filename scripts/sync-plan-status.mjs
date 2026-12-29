#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
let completed = 0;
for (const item of plan) {
  const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (fs.existsSync(fp)) {
    item.status = "completed";
    completed++;
  } else {
    item.status = "pending";
  }
}

const compact = "[\n" + plan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
fs.writeFileSync(PLAN_PATH, compact, "utf8");
console.log(`✅ Synced data/seo-plan.json: ${completed}/${plan.length} completed.`);
