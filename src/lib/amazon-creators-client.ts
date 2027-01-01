import { AMAZON_TAG_ES } from "@/lib/amazon";

export const AMAZON_PRODUCTS_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/amazon-products";

const ASIN_RE = /^[A-Z0-9]{10}$/;
const MAX_ASINS_PER_CALL = 10;
const MAX_QUERIES_PER_CALL = 6;
const CLIENT_TTL_MS = 10 * 60 * 1000;

export interface AmazonLiveItem {
  asin: string;
  country: string;
  partner_tag: string;
  marketplace: string;
  title: string | null;
  detail_page_url: string | null;
  image_large_url: string | null;
  image_medium_url: string | null;
  price_amount: number | null;
  price_currency: string | null;
  price_display: string | null;
  savings_amount: number | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  availability_type: string | null;
  availability_message: string | null;
  is_buy_box_winner: boolean | null;
  merchant_name: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
  fetched_at: string;
  expires_at: string;
}

export interface AmazonLiveVariation {
  asin: string;
  title: string | null;
  label: string;
  attributes: Record<string, string>;
  detail_page_url: string;
  image_url: string | null;
  price_amount: number | null;
  price_display: string | null;
  savings_percentage: number | null;
  list_price_display: string | null;
  in_stock: boolean;
  is_out_of_stock: boolean;
}

export interface AmazonBundleRequest {
  asins?: string[];
  searchQueries?: string[];
  variationAsin?: string;
  partnerTag?: string;
}

export interface AmazonBundleResult {
  live: boolean;
  items: Record<string, AmazonLiveItem>;
  searches: Record<string, AmazonLiveItem[]>;
  dimensions: string[];
  variations: AmazonLiveVariation[];
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const itemCache = new Map<string, CacheEntry<AmazonLiveItem | null>>();
const searchCache = new Map<string, CacheEntry<AmazonLiveItem[]>>();
const variationsCache = new Map<
  string,
  CacheEntry<{ dimensions: string[]; variations: AmazonLiveVariation[] }>
>();

const inflightRequests = new Map<string, Promise<unknown>>();

function getCached<T>(map: Map<string, CacheEntry<T>>, key: string): { hit: boolean; value?: T } {
  const entry = map.get(key);
  if (!entry) return { hit: false };
  if (entry.expiresAt <= Date.now()) {
    map.delete(key);
    return { hit: false };
  }
  return { hit: true, value: entry.value };
}

function setCached<T>(map: Map<string, CacheEntry<T>>, key: string, value: T): void {
  map.set(key, { value, expiresAt: Date.now() + CLIENT_TTL_MS });
}

export function normalizeQueryKey(query: string): string {
  return query.trim().replace(/\s+/g, " ").toLowerCase();
}

function chunkArray<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) {
    out.push(arr.slice(i, i + size));
  }
  return out;
}

async function postAmazonEndpoint<T>(
  dedupeKey: string,
  payload: Record<string, unknown>,
  timeoutMs = 8000
): Promise<T | null> {
  const existing = inflightRequests.get(dedupeKey);
  if (existing) {
    return existing as Promise<T | null>;
  }

  const run = (async () => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch(AMAZON_PRODUCTS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });
      if (!res.ok) return null;
      const data = (await res.json()) as T;
      return data;
    } catch {
      return null;
    } finally {
      clearTimeout(timer);
      inflightRequests.delete(dedupeKey);
    }
  })();

  inflightRequests.set(dedupeKey, run);
  return run;
}

interface RawBundleResponse {
  ok?: boolean;
  live?: boolean;
  items?: Record<string, AmazonLiveItem>;
  searches?: Record<string, AmazonLiveItem[]>;
  dimensions?: string[];
  variations?: AmazonLiveVariation[];
}

export async function fetchAmazonBundle(
  req: AmazonBundleRequest
): Promise<AmazonBundleResult> {
  const partnerTag = req.partnerTag || AMAZON_TAG_ES;

  const cleanAsins = Array.from(
    new Set(
      (req.asins || [])
        .map((a) => String(a || "").trim().toUpperCase())
        .filter((a) => ASIN_RE.test(a))
    )
  );

  // Deduplicate queries by normalized key while keeping original text
  const queryByNorm = new Map<string, string>();
  for (const rawQ of req.searchQueries || []) {
    const trimmed = String(rawQ || "").trim();
    if (!trimmed) continue;
    const norm = normalizeQueryKey(trimmed);
    if (!queryByNorm.has(norm)) {
      queryByNorm.set(norm, trimmed);
    }
  }

  const cleanVariationAsin =
    req.variationAsin && ASIN_RE.test(req.variationAsin.trim().toUpperCase())
      ? req.variationAsin.trim().toUpperCase()
      : "";

  const items: Record<string, AmazonLiveItem> = {};
  const searches: Record<string, AmazonLiveItem[]> = {};
  let dimensions: string[] = [];
  let variations: AmazonLiveVariation[] = [];

  const missingAsins: string[] = [];
  for (const asin of cleanAsins) {
    const c = getCached(itemCache, `${partnerTag}:${asin}`);
    if (c.hit) {
      if (c.value) items[asin] = c.value;
    } else {
      missingAsins.push(asin);
    }
  }

  const missingQueries: string[] = [];
  for (const [norm, original] of queryByNorm.entries()) {
    const c = getCached(searchCache, `${partnerTag}:${norm}`);
    if (c.hit && c.value) {
      searches[original] = c.value;
      searches[norm] = c.value;
    } else {
      missingQueries.push(original);
    }
  }

  let needVariationAsin = "";
  if (cleanVariationAsin) {
    const c = getCached(variationsCache, `${partnerTag}:${cleanVariationAsin}`);
    if (c.hit && c.value) {
      dimensions = c.value.dimensions;
      variations = c.value.variations;
    } else {
      needVariationAsin = cleanVariationAsin;
    }
  }

  if (missingAsins.length > 0 || missingQueries.length > 0 || needVariationAsin) {
    const asinChunks = missingAsins.length > 0 ? chunkArray(missingAsins, MAX_ASINS_PER_CALL) : [];
    const queryChunks =
      missingQueries.length > 0 ? chunkArray(missingQueries, MAX_QUERIES_PER_CALL) : [];

    const totalCalls = Math.max(asinChunks.length, queryChunks.length, needVariationAsin ? 1 : 0);
    const promises: Promise<void>[] = [];

    for (let i = 0; i < totalCalls; i++) {
      const aChunk = asinChunks[i] || [];
      const qChunk = queryChunks[i] || [];
      const vAsin = i === 0 ? needVariationAsin : "";

      const payload: Record<string, unknown> = {
        action: "bundle",
        country: "ES",
        partner_tag: partnerTag,
      };
      if (aChunk.length > 0) payload.asins = aChunk;
      if (qChunk.length > 0) payload.search_queries = qChunk;
      if (vAsin) payload.variation_asin = vAsin;

      const dedupeKey = `bundle:${partnerTag}:${aChunk.join(",")}|${qChunk
        .map(normalizeQueryKey)
        .join("|")}|${vAsin}`;

      promises.push(
        postAmazonEndpoint<RawBundleResponse>(dedupeKey, payload).then((res) => {
          if (!res || !res.ok) return;

          if (res.items && typeof res.items === "object") {
            for (const [asin, item] of Object.entries(res.items)) {
              const upper = asin.toUpperCase();
              items[upper] = item;
              setCached(itemCache, `${partnerTag}:${upper}`, item);
            }
          }
          for (const requestedAsin of aChunk) {
            if (!res.items || !res.items[requestedAsin]) {
              setCached(itemCache, `${partnerTag}:${requestedAsin}`, null);
            }
          }

          if (res.searches && typeof res.searches === "object") {
            for (const [q, arr] of Object.entries(res.searches)) {
              const list = Array.isArray(arr) ? arr : [];
              const norm = normalizeQueryKey(q);
              searches[q] = list;
              searches[norm] = list;
              setCached(searchCache, `${partnerTag}:${norm}`, list);
              for (const it of list) {
                if (it?.asin) {
                  setCached(itemCache, `${partnerTag}:${it.asin.toUpperCase()}`, it);
                }
              }
            }
          }

          if (vAsin) {
            const dims = Array.isArray(res.dimensions) ? res.dimensions : [];
            const vars = Array.isArray(res.variations) ? res.variations : [];
            dimensions = dims;
            variations = vars;
            setCached(variationsCache, `${partnerTag}:${vAsin}`, {
              dimensions: dims,
              variations: vars,
            });
          }
        })
      );
    }

    await Promise.all(promises);
  }

  // Ensure all originally requested queries exist in the searches map
  for (const [norm, original] of queryByNorm.entries()) {
    if (!searches[original] && searches[norm]) {
      searches[original] = searches[norm];
    }
  }

  const hasLive =
    Object.keys(items).length > 0 ||
    Object.values(searches).some((list) => list.length > 0) ||
    variations.length > 0;

  return {
    live: hasLive,
    items,
    searches,
    dimensions,
    variations,
  };
}

interface RawSearchResponse {
  ok?: boolean;
  live?: boolean;
  results?: AmazonLiveItem[];
}

export async function fetchAmazonSearch(
  keywords: string,
  limit = 3,
  partnerTag = AMAZON_TAG_ES
): Promise<AmazonLiveItem[]> {
  const clean = keywords.trim();
  if (!clean) return [];
  const norm = normalizeQueryKey(clean);
  const cached = getCached(searchCache, `${partnerTag}:${norm}`);
  if (cached.hit && cached.value) {
    return cached.value.slice(0, limit);
  }

  const dedupeKey = `search:${partnerTag}:${norm}:${limit}`;
  const res = await postAmazonEndpoint<RawSearchResponse>(dedupeKey, {
    action: "search",
    country: "ES",
    partner_tag: partnerTag,
    keywords: clean,
    limit,
  });

  const list = res?.ok && Array.isArray(res.results) ? res.results : [];
  setCached(searchCache, `${partnerTag}:${norm}`, list);
  return list.slice(0, limit);
}

interface RawVariationsResponse {
  ok?: boolean;
  live?: boolean;
  dimensions?: string[];
  variations?: AmazonLiveVariation[];
}

export async function fetchAmazonVariations(
  asin: string,
  partnerTag = AMAZON_TAG_ES
): Promise<{ dimensions: string[]; variations: AmazonLiveVariation[] }> {
  const upper = String(asin || "").trim().toUpperCase();
  if (!ASIN_RE.test(upper)) return { dimensions: [], variations: [] };

  const cached = getCached(variationsCache, `${partnerTag}:${upper}`);
  if (cached.hit && cached.value) {
    return cached.value;
  }

  const dedupeKey = `variations:${partnerTag}:${upper}`;
  const res = await postAmazonEndpoint<RawVariationsResponse>(dedupeKey, {
    action: "variations",
    country: "ES",
    partner_tag: partnerTag,
    asin: upper,
  });

  const result = {
    dimensions: res?.ok && Array.isArray(res.dimensions) ? res.dimensions : [],
    variations: res?.ok && Array.isArray(res.variations) ? res.variations : [],
  };
  setCached(variationsCache, `${partnerTag}:${upper}`, result);
  return result;
}

export function formatFetchedAtEs(iso?: string | null): string | null {
  if (!iso) return null;
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return null;
  try {
    return new Intl.DateTimeFormat("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(d);
  } catch {
    return iso.slice(0, 16).replace("T", " ");
  }
}
