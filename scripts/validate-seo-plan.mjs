#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Audit for MiHamaca.top data/seo-plan.json
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const EXPECTED_TOTAL = 280;
const EXPECTED_TRANS = 150;
const EXPECTED_INFO = 130;
const EXPECTED_DAY1 = 56;
const EXPECTED_VAULT = 224;
const EXPECTED_IMAGES = 20;
const CLUSTERS = [
  "hamacas-con-soporte",
  "hamacas-colgantes-clasicas",
  "sillas-colgantes",
  "hamacas-camping-mosquitera",
  "tarps-aislantes-lluvia",
  "anclajes-correas-accesorios",
  "hamacas-interior-hogar-infantil",
];
const VALID_SUBTYPES = new Set([
  "single-product",
  "brand",
  "product-type",
  "top-ranking",
  "vs-comparison",
]);

if (plan.length !== EXPECTED_TOTAL) {
  errors.push(`Total entries=${plan.length}, expected ${EXPECTED_TOTAL}`);
}

const trans = plan.filter((p) => p.type === "transactional");
const infos = plan.filter((p) => p.type === "informational");
const day1 = plan.filter((p) => p.seoStatus === "indexed");
const vault = plan.filter((p) => p.seoStatus === "vault");
const withImg = plan.filter((p) => p.requiresImage === true);

if (trans.length !== EXPECTED_TRANS) errors.push(`Transactional=${trans.length}, expected ${EXPECTED_TRANS}`);
if (infos.length !== EXPECTED_INFO) errors.push(`Informational=${infos.length}, expected ${EXPECTED_INFO}`);
if (day1.length !== EXPECTED_DAY1) errors.push(`Day-1 indexed=${day1.length}, expected ${EXPECTED_DAY1}`);
if (vault.length !== EXPECTED_VAULT) errors.push(`Vault=${vault.length}, expected ${EXPECTED_VAULT}`);
if (withImg.length !== EXPECTED_IMAGES) errors.push(`requiresImage=${withImg.length}, expected ${EXPECTED_IMAGES}`);

const slugSet = new Set();
const kwSet = new Set();
const titleSet = new Set();
const descSet = new Set();
const bySlug = new Map(plan.map((p) => [p.slug, p]));
const clusterDay1Count = new Map();
const dayCounts = new Map();

for (const item of plan) {
  if (!CLUSTERS.includes(item.cluster)) errors.push(`Invalid cluster ${item.cluster} on ${item.slug}`);
  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (/202[4-9]/.test(item.slug)) errors.push(`Year in slug (must be evergreen): ${item.slug}`);

  if (slugSet.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugSet.add(item.slug);

  const normKw = item.primaryKeyword.trim().toLowerCase();
  if (kwSet.has(normKw)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  kwSet.add(normKw);

  const normTitle = item.title.trim().toLowerCase();
  if (titleSet.has(normTitle)) errors.push(`Duplicate title: ${item.title}`);
  titleSet.add(normTitle);

  const normDesc = item.metaDescription.trim().toLowerCase();
  if (descSet.has(normDesc)) errors.push(`Duplicate metaDescription on ${item.slug}`);
  descSet.add(normDesc);

  if (item.type === "transactional") {
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}`);
    }
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length === 0) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords < 1100) errors.push(`minWords < 1100 on ${item.slug}`);
  } else {
    if (item.transactionalSubtype !== null) errors.push(`Informational has subtype on ${item.slug}`);
    if (item.requiresImage) errors.push(`Informational requiresImage=true on ${item.slug}`);
    if (item.minWords < 850) errors.push(`minWords < 850 on ${item.slug}`);
  }

  if (item.requiresImage) {
    if (item.seoStatus !== "indexed") errors.push(`requiresImage item not indexed on Day-1: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Missing uniqueVisualBrief on ${item.slug}`);
  }

  if (item.seoStatus === "indexed") {
    clusterDay1Count.set(item.cluster, (clusterDay1Count.get(item.cluster) || 0) + 1);
  } else {
    dayCounts.set(item.releaseAt, (dayCounts.get(item.releaseAt) || 0) + 1);
  }

  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 2) {
    errors.push(`Too few relatedClusterSlugs on ${item.slug}`);
  } else {
    for (const rel of item.relatedClusterSlugs) {
      const target = bySlug.get(rel);
      if (!target) {
        errors.push(`Missing related slug ${rel} referenced by ${item.slug}`);
      } else if (target.releaseAt > item.releaseAt) {
        errors.push(`Future vault link: ${item.slug} (${item.releaseAt}) -> ${rel} (${target.releaseAt})`);
      }
    }
  }
}

for (const c of CLUSTERS) {
  const n = clusterDay1Count.get(c) || 0;
  if (n < 3) errors.push(`Cluster ${c} has only ${n} Day-1 indexed articles (min 3)`);
}

for (const [date, count] of dayCounts.entries()) {
  if (count > 4) errors.push(`Vault spike on ${date}: ${count} articles`);
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 40)) console.error(` - ${e}`);
  process.exit(1);
}

const subtypes = {};
for (const t of trans) {
  subtypes[t.transactionalSubtype] = (subtypes[t.transactionalSubtype] || 0) + 1;
}

console.log("✅ SEO PLAN AUDIT PASSED (0 errors, 0% cannibalization):");
console.log(`   Total: ${plan.length} | Transactional: ${trans.length} | Informational: ${infos.length}`);
console.log(`   Subtypes:`, subtypes);
console.log(`   Day-1 Indexed (20%): ${day1.length} | Vault (80%): ${vault.length} | Images: ${withImg.length}`);
console.log(`   Day-1 per cluster:`, Object.fromEntries(clusterDay1Count));
console.log(`   Vault release span: ${[...dayCounts.keys()].sort()[0]} .. ${[...dayCounts.keys()].sort().at(-1)} (${dayCounts.size} days)`);
