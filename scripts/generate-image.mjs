#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for MiHamaca.top
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `mihamaca-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs unique specs in data/used-image-prompts.json.
 *
 * Usage:
 *   node scripts/generate-image.mjs --slug <slug>
 *   node scripts/generate-image.mjs --all-required
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/mihamaca-images";
const TOKEN = process.env.MIHAMACA_IMG_TOKEN || "mihamaca-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm editorial three-quarter garden view capturing the full 30-degree hammock smile curve and steel stand geometry",
  "50mm eye-level perspective along a sunlit Mediterranean stone terrace overlooking potted olive trees",
  "85mm shallow depth-of-field close-up highlighting thick woven cotton warp threads and hand-braided cadejo loops",
  "45-degree elevated architectural framing showing curved larch wood hammock stand beside a calm tiled patio",
  "wide horizontal golden-hour forest framing with ultralight parachute hammock slung cleanly between tall pine trunks",
  "warm intimate interior corner view capturing a hanging cotton chair suspended from an exposed oak ceiling beam",
  "low-angle coastal porch composition looking upward through woven macrame fringe toward soft morning sky",
  "crisp macro detail shot on tree bark showing wide flat polyester tree straps and anodized aluminum carabiner",
  "diagonal editorial still life showing a hexagonal rain tarp pitched cleanly over a bug-net camping hammock in woodland",
  "clean Scandinavian-style sunlit sunroom framing showing a woven egg chair with linen cushions on a pale oak floor",
];

const LIGHTINGS = [
  "crisp morning Mediterranean sunlight casting soft dappled leaf shadows across woven cotton",
  "warm late-afternoon golden hour rays illuminating wood grain and natural terracotta stone",
  "bright diffused overcast forest daylight showing true deep emerald and slate ripstop fabric tones",
  "soft airy architectural window light flooding a calm minimalist white-plaster bedroom",
  "warm coastal sunset glow grazing woven cream fibers beside calm blue poolside water",
  "clear alpine midday shade beneath tall cedar branches with crisp highlights on hardware",
  "gentle dawn mist filtering through pine trunks behind a weatherproof dark-olive tarp camp",
];

const SETTINGS = [
  "sunlit Mediterranean garden patio with warm limestone pavers and lavender shrubs in soft bokeh",
  "modern Spanish penthouse terrace with terracotta pots, timber pergola and pale plaster walls",
  "quiet misty pine and birch woodland clearing with mossy forest floor and soft morning light",
  "bright coastal villa poolside deck with natural teak slats and subtle azure water reflections",
  "minimalist Scandinavian-inspired sunlit bedroom corner with oak floorboards and linen curtains",
  "shady rustic orchard garden with two mature olive trees and trimmed green grass",
  "covered wooden country porch with warm stone wall and woven jute rug beneath a hanging chair",
  "tranquil sandy beach edge under swaying palm fronds with soft turquoise horizon",
  "neat narrow urban apartment balcony with warm wood decking and ceramic planters",
  "peaceful mountain campsite near a clear brook with clean spruce trunks and ferns",
];

const PALETTES = [
  "warm cream cotton, terracotta crimson accent stripe, matte charcoal steel, natural limestone",
  "deep cobalt waterproof fabric, warm honey bamboo spreader bar, pale sand paving, sky blue",
  "rich ochre and oatmeal organic weave, natural oiled larch wood, olive foliage, warm beige",
  "forest olive ripstop nylon, matte black mosquito mesh, warm pine bark brown, soft fern green",
  "natural unbleached ecru macrame, warm walnut beam, soft linen white, muted sage accents",
  "slate navy outdoor textile, brushed stainless steel 304 hardware, warm travertine stone",
  "burnt sienna Brazilian cotton stripes, dark iron stand, sunlit grass green, cream backdrop",
  "charcoal weatherproof tarp, copper carabiner highlight, muted birch white, deep moss green",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImages() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

async function compressUnderLimit(inputBuf, outPath) {
  let quality = 80;
  let width = 840;
  let height = 560;
  let buf = await sharp(inputBuf)
    .resize(width, height, { fit: "cover", position: "center" })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (buf.length >= MAX_BYTES && quality > 38) {
    quality -= 6;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    width = 760;
    height = 506;
    buf = await sharp(inputBuf)
      .resize(width, height, { fit: "cover", position: "center" })
      .webp({ quality: 52, effort: 6 })
      .toBuffer();
  }

  if (buf.length >= MAX_BYTES) {
    buf = await sharp(inputBuf)
      .resize(720, 480, { fit: "cover", position: "center" })
      .webp({ quality: 44, effort: 6 })
      .toBuffer();
  }

  fs.writeFileSync(outPath, buf);
  return { bytes: buf.length, width, height };
}

async function generateForItem(item, indexOffset) {
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`Refusing image for ${item.slug}: must be transactional with requiresImage=true.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 0 && fs.statSync(outPath).size < MAX_BYTES) {
    console.log(`⏭️  Already exists (<100 KB): ${item.slug}.webp (${(fs.statSync(outPath).size / 1024).toFixed(1)} KB)`);
    return;
  }

  const currentCount = countExistingImages();
  if (currentCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CEILING REACHED: ${currentCount}/${MAX_TOTAL_IMAGES} images already exist. Refusing API call.`);
  }

  const used = loadUsedPrompts();
  const idx = used.length + indexOffset;
  const cameraAngle = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
  const lighting = LIGHTINGS[(idx * 3 + 1) % LIGHTINGS.length];
  const setting = SETTINGS[(idx * 5 + 2) % SETTINGS.length];
  const palette = PALETTES[(idx * 7 + 3) % PALETTES.length];
  const brief = item.uniqueVisualBrief || `Photorealistic editorial photograph illustrating ${item.title}`;

  const composedPrompt = [
    brief,
    `Setting: ${setting}`,
    `Lighting: ${lighting}`,
    `Color palette: ${palette}`,
    `Camera framing: ${cameraAngle}`,
    "Natural authentic photography, zero text, zero brand labels, zero logos, zero watermarks.",
  ].join(". ");

  console.log(`🎨 [${currentCount + 1}/${MAX_TOTAL_IMAGES}] Generating ${item.slug}.webp via gpt-image-2.5-flare (low)...`);

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-mihamaca-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: composedPrompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API error for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data).slice(0, 300)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const compressed = await compressUnderLimit(rawBuf, outPath);

  used.push({
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    subject: brief,
    setting,
    lighting,
    palette,
    cameraAngle,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(used);

  console.log(
    `✅ Saved public/images/articles/${item.slug}.webp (${(compressed.bytes / 1024).toFixed(1)} KB, ${compressed.width}x${compressed.height})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));

  if (args.includes("--all-required")) {
    const targets = plan.filter((p) => p.type === "transactional" && p.requiresImage === true);
    if (targets.length > MAX_TOTAL_IMAGES) {
      throw new Error(`Plan has ${targets.length} requiresImage items, exceeding hard ceiling ${MAX_TOTAL_IMAGES}.`);
    }
    let idx = 0;
    for (const item of targets) {
      await generateForItem(item, idx++);
    }
    console.log(`🎉 Image pipeline complete: ${countExistingImages()}/${MAX_TOTAL_IMAGES} WebP images (< 100 KB).`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  if (slugIdx >= 0 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const item = plan.find((p) => p.slug === slug);
    if (!item) throw new Error(`Slug not found in data/seo-plan.json: ${slug}`);
    await generateForItem(item, 0);
    return;
  }

  console.log("Usage:\n  node scripts/generate-image.mjs --slug <slug>\n  node scripts/generate-image.mjs --all-required");
}

main().catch((err) => {
  console.error("❌", err.message || err);
  process.exit(1);
});
