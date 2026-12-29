#!/usr/bin/env node
/**
 * Validates authored articles against MiHamaca.top SEO 360° & word-count rules.
 * Usage:
 *   node scripts/validate-articles.mjs
 *   node scripts/validate-articles.mjs --require-all
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const PUBLIC_DIR = path.join(ROOT, "public");
const requireAll = process.argv.includes("--require-all");

const BANNED_PHRASES = [
  "en el mundo actual",
  "en la era digital actual",
  "sumérgete en",
  "sumergete en",
  "ya seas un experto o un principiante",
  "en conclusión",
  "es crucial destacar que",
];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const errors = [];
let checked = 0;

function flattenText(art) {
  const parts = [art.directAnswer || ""];
  if (art.comparisonTable) {
    parts.push(art.comparisonTable.caption || "", ...(art.comparisonTable.headers || []));
    for (const r of art.comparisonTable.rows || []) parts.push(...r);
  }
  for (const p of art.products || []) {
    parts.push(p.name, p.bestFor, p.analysis, ...(p.keySpecs || []), ...(p.pros || []), ...(p.cons || []));
  }
  for (const s of art.sections || []) {
    parts.push(s.heading || "", ...(s.paragraphs || []), ...(s.bullets || []));
    if (s.callout) parts.push(s.callout.label || "", s.callout.text || "");
    if (s.table) {
      parts.push(s.table.caption || "", ...(s.table.headers || []));
      for (const r of s.table.rows || []) parts.push(...r);
    }
  }
  if (art.buyersGuide) {
    parts.push(art.buyersGuide.heading || "", ...(art.buyersGuide.paragraphs || []));
  }
  for (const f of art.faqs || []) parts.push(f.question || "", f.answer || "");
  return parts.join(" ");
}

for (const planItem of plan) {
  const fp = path.join(ARTICLES_DIR, `${planItem.slug}.json`);
  if (!fs.existsSync(fp)) {
    if (requireAll) errors.push(`Missing article file: ${planItem.slug}.json`);
    continue;
  }
  checked++;
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const text = flattenText(art);
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const minW = planItem.type === "transactional" ? 1100 : 850;

  if (words < minW) {
    errors.push(`[WORDCOUNT] ${planItem.slug}: ${words} words < min ${minW}`);
  }

  const lower = text.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`[CLICHE] ${planItem.slug} contains banned phrase "${phrase}"`);
    }
  }

  if (!Array.isArray(art.products) || art.products.length === 0) {
    errors.push(`[AMAZON] ${planItem.slug} missing contextual Amazon product card(s)`);
  } else {
    for (const p of art.products) {
      if (!p.queryES || !p.queryUS) {
        errors.push(`[AMAZON] ${planItem.slug} product "${p.name}" missing queryES/queryUS`);
      }
    }
  }

  if (planItem.type === "transactional") {
    if (!art.comparisonTable || !art.comparisonTable.rows || art.comparisonTable.rows.length < 2) {
      errors.push(`[TABLE] Transactional ${planItem.slug} missing top comparisonTable`);
    }
    if (art.products.length < 2) {
      errors.push(`[PRODUCTS] Transactional ${planItem.slug} should analyze >= 2 products/alternatives`);
    }
  } else {
    const hasTable = (art.sections || []).some((s) => s.table && s.table.rows?.length >= 2) || Boolean(art.comparisonTable);
    if (!hasTable) {
      errors.push(`[TABLE] Informational ${planItem.slug} missing useful HTML data table`);
    }
    if (art.requiresImage || art.image) {
      errors.push(`[IMG] Informational ${planItem.slug} must NOT have an image`);
    }
  }

  if (!Array.isArray(art.faqs) || art.faqs.length < 3) {
    errors.push(`[FAQ] ${planItem.slug} has fewer than 3 FAQs`);
  }

  if (planItem.requiresImage) {
    const imgPath = path.join(PUBLIC_DIR, "images", "articles", `${planItem.slug}.webp`);
    if (requireAll) {
      if (!fs.existsSync(imgPath)) {
        errors.push(`[IMG] Missing required WebP image: ${imgPath}`);
      } else if (fs.statSync(imgPath).size >= 100 * 1024) {
        errors.push(`[IMG] Image exceeds 100 KB: ${imgPath}`);
      }
    }
  }

  for (const rel of art.relatedSlugs || []) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`[LINK] ${planItem.slug} references unknown slug ${rel}`);
    } else if (target.releaseAt > planItem.releaseAt) {
      errors.push(`[VAULT-LINK] ${planItem.slug} (${planItem.releaseAt}) links to future vault ${rel} (${target.releaseAt})`);
    }
  }
}

if (errors.length > 0) {
  console.error(`❌ ARTICLE VALIDATION FAILED (${errors.length} issues across ${checked} checked):`);
  for (const e of errors.slice(0, 50)) console.error(` - ${e}`);
  process.exit(1);
}

console.log(`✅ ARTICLE VALIDATION PASSED (${checked}/${plan.length} articles verified, 0 errors).`);
