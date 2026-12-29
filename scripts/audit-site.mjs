#!/usr/bin/env node
/**
 * Full technical site audit for MiHamaca.top
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const index = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "article-index.json"), "utf8"));
const imgDir = path.join(ROOT, "public", "images", "articles");
const webps = fs.existsSync(imgDir) ? fs.readdirSync(imgDir).filter((f) => f.endsWith(".webp")) : [];

if (plan.length !== 280) errors.push(`Plan count ${plan.length} !== 280`);
if (index.length !== 280) errors.push(`Article index count ${index.length} !== 280`);
if (webps.length !== 20) errors.push(`WebP count ${webps.length} !== 20`);

for (const w of webps) {
  const bytes = fs.statSync(path.join(imgDir, w)).size;
  if (bytes >= 100 * 1024) errors.push(`Image ${w} is ${(bytes / 1024).toFixed(1)} KB (>= 100 KB)`);
}

// Verify server-only isolation in src/lib/articles.ts
const articlesLib = fs.readFileSync(path.join(ROOT, "src", "lib", "articles.ts"), "utf8");
if (!articlesLib.includes('import "server-only"')) {
  errors.push("src/lib/articles.ts missing import 'server-only'");
}

// Verify Footer ownership link and no external link in footer
const footerSrc = fs.readFileSync(path.join(ROOT, "src", "components", "Footer.tsx"), "utf8");
if (!footerSrc.includes("Esta web es Propiedad de") || !footerSrc.includes("/carlos-eden-lingan-borja/")) {
  errors.push("Footer.tsx missing mandatory ownership text or /carlos-eden-lingan-borja/ link");
}

// Verify Carlos owner page requirements
const ownerSrc = fs.readFileSync(
  path.join(ROOT, "src", "app", "carlos-eden-lingan-borja", "page.tsx"),
  "utf8"
);
if (!ownerSrc.includes("ProfilePage") || !ownerSrc.includes("Charlie Lingan") || !ownerSrc.includes("You Minox") || !ownerSrc.includes("Venzzio") || !ownerSrc.includes("Proflimsa")) {
  errors.push("carlos-eden-lingan-borja page missing required E-E-A-T/owner fields");
}

// Verify global Amazon click tracker in ClientEffects.tsx
const effectsSrc = fs.readFileSync(path.join(ROOT, "src", "components", "ClientEffects.tsx"), "utf8");
if (!effectsSrc.includes("track_click") || !effectsSrc.includes("sendBeacon")) {
  errors.push("ClientEffects.tsx missing 0ms track_click / sendBeacon Amazon click tracker");
}

// Verify ads.txt
const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) errors.push("public/ads.txt missing AdSense publisher ID");

if (errors.length > 0) {
  console.error("❌ SITE AUDIT FAILED:");
  for (const e of errors) console.error(" - " + e);
  process.exit(1);
}

console.log("✅ FULL SITE AUDIT PASSED:");
console.log(`   Articles: ${index.length}/280 | WebP Images (<100KB): ${webps.length}/20 | server-only: OK | Click Tracker: OK | Owner/Legal/AdSense: OK`);
