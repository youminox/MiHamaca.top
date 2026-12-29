#!/usr/bin/env node
/**
 * Rebuilds lightweight data/article-index.json DTOs from src/content/articles/*.json
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const INDEX_PATH = path.join(ROOT, "data", "article-index.json");
const PUBLIC_DIR = path.join(ROOT, "public");
const MAX_IMAGE_BYTES = 100 * 1024;

function countWords(article) {
  const chunks = [article.directAnswer || ""];
  if (article.comparisonTable) {
    chunks.push(article.comparisonTable.caption || "");
    chunks.push(...(article.comparisonTable.headers || []));
    for (const row of article.comparisonTable.rows || []) chunks.push(...row);
  }
  for (const prod of article.products || []) {
    chunks.push(prod.name, prod.bestFor, prod.analysis, ...(prod.keySpecs || []), ...(prod.pros || []), ...(prod.cons || []));
  }
  for (const sec of article.sections || []) {
    chunks.push(sec.heading || "", ...(sec.paragraphs || []), ...(sec.bullets || []));
    if (sec.callout) chunks.push(sec.callout.label || "", sec.callout.text || "");
    if (sec.table) {
      chunks.push(sec.table.caption || "", ...(sec.table.headers || []));
      for (const row of sec.table.rows || []) chunks.push(...row);
    }
  }
  if (article.buyersGuide) {
    chunks.push(article.buyersGuide.heading || "", ...(article.buyersGuide.paragraphs || []));
  }
  for (const faq of article.faqs || []) {
    chunks.push(faq.question || "", faq.answer || "");
  }
  return chunks
    .join(" ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json")).sort()
  : [];

const index = [];
for (const file of files) {
  const fp = path.join(ARTICLES_DIR, file);
  const art = JSON.parse(fs.readFileSync(fp, "utf8"));
  const wc = countWords(art);
  if (art.wordCount !== wc) {
    art.wordCount = wc;
    art.readTime = `${Math.max(4, Math.ceil(wc / 210))} min de lectura`;
    fs.writeFileSync(fp, JSON.stringify(art, null, 2) + "\n", "utf8");
  }

  let validImg = null;
  if (art.type === "transactional" && art.requiresImage && art.image) {
    const abs = path.join(PUBLIC_DIR, art.image.replace(/^\/+/, ""));
    if (fs.existsSync(abs) && fs.statSync(abs).size > 0 && fs.statSync(abs).size < MAX_IMAGE_BYTES) {
      validImg = art.image;
    }
  }

  index.push({
    slug: art.slug,
    type: art.type,
    transactionalSubtype: art.type === "transactional" ? art.transactionalSubtype : null,
    cluster: art.cluster,
    title: art.title,
    metaDescription: art.metaDescription,
    primaryKeyword: art.primaryKeyword,
    wordCount: wc,
    requiresImage: Boolean(validImg),
    image: validImg,
    imageWidth: validImg ? art.imageWidth || 840 : null,
    imageHeight: validImg ? art.imageHeight || 560 : null,
    imageAlt: validImg ? art.imageAlt || art.title : null,
    readTime: art.readTime,
    seoStatus: art.seoStatus === "vault" ? "vault" : "indexed",
    releaseAt: art.releaseAt,
    publishedAt: art.publishedAt || art.releaseAt,
    updatedAt: art.updatedAt || art.releaseAt,
  });
}

fs.writeFileSync(INDEX_PATH, JSON.stringify(index, null, 2) + "\n", "utf8");
console.log(`✅ Rebuilt data/article-index.json with ${index.length} articles.`);
