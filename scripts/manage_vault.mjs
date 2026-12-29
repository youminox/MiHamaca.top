#!/usr/bin/env node
/**
 * Vault Manager CLI for MiHamaca.top (inspired by fuxion.site)
 * Usage:
 *   node scripts/manage_vault.mjs status
 *   node scripts/manage_vault.mjs release --count 10
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");

const todayIso = new Date().toISOString().slice(0, 10);
const args = process.argv.slice(2);
const cmd = args[0] || "status";

if (!fs.existsSync(PLAN_PATH)) {
  console.error("data/seo-plan.json not found.");
  process.exit(1);
}

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

if (cmd === "status") {
  const active = plan.filter((p) => p.seoStatus === "indexed" || p.releaseAt <= todayIso);
  const vault = plan.filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso);
  const completed = plan.filter((p) => p.status === "completed");
  const byMonth = {};
  for (const v of vault) {
    const ym = v.releaseAt.slice(0, 7);
    byMonth[ym] = (byMonth[ym] || 0) + 1;
  }
  console.log(`MiHamaca.top Vault Status (Today: ${todayIso})`);
  console.log(`  Total planned:   ${plan.length}`);
  console.log(`  Written on disk: ${completed.length}`);
  console.log(`  Active today:    ${active.length}`);
  console.log(`  In vault:        ${vault.length}`);
  console.log(`  Upcoming drip by month:`, byMonth);
  process.exit(0);
}

if (cmd === "release") {
  const idxFlag = args.indexOf("--count");
  const count = idxFlag >= 0 ? Math.max(1, Number.parseInt(args[idxFlag + 1] || "5", 10)) : 5;
  const upcoming = plan
    .filter((p) => p.seoStatus === "vault" && p.releaseAt > todayIso)
    .sort((a, b) => a.releaseAt.localeCompare(b.releaseAt))
    .slice(0, count);

  for (const item of upcoming) {
    item.seoStatus = "indexed";
    item.releaseAt = todayIso;
    const fp = path.join(ARTICLES_DIR, `${item.slug}.json`);
    if (fs.existsSync(fp)) {
      const art = JSON.parse(fs.readFileSync(fp, "utf8"));
      art.seoStatus = "indexed";
      art.releaseAt = todayIso;
      art.publishedAt = todayIso;
      art.updatedAt = todayIso;
      fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
    }
  }

  const compact = "[\n" + plan.map((o) => JSON.stringify(o)).join(",\n") + "\n]\n";
  fs.writeFileSync(PLAN_PATH, compact, "utf8");
  if (fs.existsSync(INDEX_PATH)) {
    const idx = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8"));
    const promoted = new Set(upcoming.map((u) => u.slug));
    for (const row of idx) {
      if (promoted.has(row.slug)) {
        row.seoStatus = "indexed";
        row.releaseAt = todayIso;
        row.publishedAt = todayIso;
        row.updatedAt = todayIso;
      }
    }
    fs.writeFileSync(INDEX_PATH, JSON.stringify(idx, null, 2) + "\n", "utf8");
  }
  console.log(`Released ${upcoming.length} vault articles to indexed (${todayIso}).`);
  process.exit(0);
}

console.log("Usage: node scripts/manage_vault.mjs [status | release --count N]");
