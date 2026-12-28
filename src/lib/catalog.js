/* global process */
import { products as localRawProducts } from '@/data/products';
import {
  API_BASE_URL,
  TEST_PRODUCT_NAMES,
  TEST_CATEGORIES,
  resolveImgSrc,
  sanitizeProductText,
  normalizeCategory,
  slugifyCategory,
} from './seo';

const cleanStr = (s) =>
  sanitizeProductText(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

const cleanBaseStr = (s) =>
  sanitizeProductText(s || '')
    .replace(/\([^)]*\)/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

/**
 * Reject stale Vite dev paths like `/src/assets/...` that cannot load in production.
 */
export function isUsableImageUrl(url) {
  const s = resolveImgSrc(url).trim();
  if (!s) return false;
  if (s.startsWith('/src/assets/')) return false;
  return true;
}

/**
 * Match a remote database product to its bundled local asset entry.
 * Handles typos (e.g. Loundry -> Laundry), parenthetical suffixes
 * (e.g. "(Deep Clean Pack)" or bed dimensions), and disambiguates duplicate
 * titles by closest selling price (e.g. Laundry Pods ₹179 vs ₹84).
 */
export function matchLocalProduct(fp, localList) {
  if (!fp || !Array.isArray(localList) || localList.length === 0) return undefined;
  const fpClean = cleanStr(fp.name || fp.title);
  const fpBase = cleanBaseStr(fp.name || fp.title);
  const fpPrice = parseFloat(fp.offerPrice ?? fp.price ?? 0) || 0;

  const pickBest = (candidates) => {
    if (candidates.length === 0) return undefined;
    if (candidates.length === 1 || fpPrice <= 0) {
      return candidates.find((c) => cleanStr(c.title || c.name) === fpClean) || candidates[0];
    }
    return [...candidates].sort((a, b) => {
      const da = Math.abs((parseFloat(a.offerPrice ?? a.price ?? 0) || 0) - fpPrice);
      const db = Math.abs((parseFloat(b.offerPrice ?? b.price ?? 0) || 0) - fpPrice);
      if (Math.abs(da - db) > 0.01) return da - db;
      const aExact = cleanStr(a.title || a.name) === fpClean ? 0 : 1;
      const bExact = cleanStr(b.title || b.name) === fpClean ? 0 : 1;
      return aExact - bExact;
    })[0];
  };

  // 1. Exact + base title match (disambiguated by closest price, exact title wins ties)
  const exact = localList.filter((ip) => cleanStr(ip.title || ip.name) === fpClean);
  const baseMatches =
    fpBase.length >= 6
      ? localList.filter((ip) => cleanBaseStr(ip.title || ip.name) === fpBase)
      : [];
  const combined = Array.from(new Set([...exact, ...baseMatches]));
  if (combined.length > 0) return pickBest(combined);

  // 2. Prefix match for slightly truncated/extended titles
  if (fpBase.length >= 12) {
    const prefixMatches = localList.filter((ip) => {
      const ipBase = cleanBaseStr(ip.title || ip.name);
      return ipBase.length >= 12 && (fpBase.startsWith(ipBase) || ipBase.startsWith(fpBase));
    });
    if (prefixMatches.length > 0) return pickBest(prefixMatches);
  }

  return undefined;
}

export function normalizeProduct(p, fallbackIdx = 0) {
  if (!p) return null;
  const rawGallery = Array.isArray(p.gallery)
    ? p.gallery.map(resolveImgSrc).filter(isUsableImageUrl)
    : [];
  const candidateImg = resolveImgSrc(p.image_url) || resolveImgSrc(p.image);
  const rawImg = isUsableImageUrl(candidateImg) ? candidateImg : rawGallery[0] || '';
  const gallery = rawGallery.length > 0 ? rawGallery : rawImg ? [rawImg] : [];

  const basePrice = parseFloat(p.offerPrice ?? p.price ?? 0) || 0;
  const rawOld =
    p.oldPrice !== undefined && p.oldPrice !== null && p.oldPrice !== ''
      ? parseFloat(p.oldPrice)
      : p.old_price !== undefined && p.old_price !== null && p.old_price !== ''
      ? parseFloat(p.old_price)
      : null;

  const discountNum = parseFloat(p.discount || 0) || 0;
  const oldPrice =
    rawOld !== null && !Number.isNaN(rawOld) && rawOld > 0
      ? rawOld
      : discountNum > 0 && discountNum < 100
      ? Math.round((basePrice * 100) / (100 - discountNum))
      : basePrice > 0
      ? Math.round(basePrice * 1.2)
      : null;

  const name = sanitizeProductText(p.name || p.title || 'Product');
  const brand = sanitizeProductText(p.brand || '');
  const gtin = String(p.gtin || '').trim();
  const description = sanitizeProductText(p.description || p.content || '');
  const content = sanitizeProductText(p.content || '');
  const category = normalizeCategory(p.category);

  const normalizedVariants = (Array.isArray(p.variants) ? p.variants : []).map((v) => {
    const vP = parseFloat(v?.price ?? v?.offerPrice);
    const vOld = parseFloat(v?.oldPrice ?? v?.old_price);
    return {
      ...v,
      price: !Number.isNaN(vP) && vP > 0 ? vP : basePrice,
      offerPrice: !Number.isNaN(vP) && vP > 0 ? vP : basePrice,
      oldPrice: !Number.isNaN(vOld) && vOld > 0 ? vOld : oldPrice,
      old_price: !Number.isNaN(vOld) && vOld > 0 ? vOld : oldPrice,
    };
  });

  return {
    ...p,
    id: p.id != null ? String(p.id) : String(fallbackIdx + 1),
    name,
    title: name,
    brand,
    gtin,
    description,
    content,
    category,
    categorySlug: slugifyCategory(category),
    price: basePrice,
    offerPrice: basePrice,
    oldPrice,
    old_price: oldPrice,
    discount: discountNum,
    stock: Number(p.stock ?? p.count ?? 10),
    image: rawImg,
    image_url: rawImg,
    gallery,
    freeShipping: p.freeShipping !== false,
    sizes: Array.isArray(p.sizes) ? p.sizes : [],
    colors: Array.isArray(p.colors) ? p.colors : [],
    variants: normalizedVariants,
    highlights: Array.isArray(p.highlights) ? p.highlights.map(sanitizeProductText) : [],
    created_at: p.created_at || null,
  };
}

export function isRealPublicProduct(p) {
  if (!p) return false;
  if (p.isActive === false) return false;
  const nameLower = (p.name || p.title || '').trim().toLowerCase();
  const catLower = (p.category || '').trim().toLowerCase();
  if (!nameLower || TEST_PRODUCT_NAMES.has(nameLower) || TEST_CATEGORIES.has(catLower)) return false;
  return true;
}

const normalizedLocalProducts = localRawProducts
  .map((p, idx) => normalizeProduct(p, idx))
  .filter(isRealPublicProduct);

function sortNewestFirst(list) {
  return [...list].sort((a, b) => {
    const dateA = a.created_at ? new Date(a.created_at).getTime() : 0;
    const dateB = b.created_at ? new Date(b.created_at).getTime() : 0;
    if (dateB !== dateA) return dateB - dateA;
    return (parseInt(b.id, 10) || 0) - (parseInt(a.id, 10) || 0);
  });
}

export function getLocalCatalog() {
  return sortNewestFirst(normalizedLocalProducts);
}

// The bundled list used to be numbered 28 higher than the database, and those
// links were published (e.g. /product-view/85 for product 57).
const LEGACY_ID_OFFSET = 28;
const LEGACY_ID_MAX = 85;

/**
 * Current product for an old, no longer valid product link. Only call this once the
 * ID is known not to exist, so a new product that reuses the number always wins.
 */
export function findProductByLegacyId(id, catalog) {
  const legacyId = Number(id);
  if (!Number.isInteger(legacyId) || legacyId <= LEGACY_ID_OFFSET || legacyId > LEGACY_ID_MAX) {
    return null;
  }
  return catalog.find((p) => String(p.id) === String(legacyId - LEGACY_ID_OFFSET)) || null;
}

/**
 * Correct items saved in a browser (cart/wishlist) while pages carried the old IDs.
 * Items from the live API have created_at and are already right.
 */
export function repairSavedItemIds(items) {
  if (!Array.isArray(items)) return [];
  return items.map((item) => {
    if (!item || item.created_at) return item;
    const match = matchLocalProduct(item, normalizedLocalProducts);
    if (!match || String(match.id) === String(item.id)) return item;
    return {
      ...item,
      id: match.id,
      ...(item.cart_item_key
        ? { cart_item_key: `${match.id}_${item.selectedSize || ''}_${item.selectedColor || ''}` }
        : {}),
    };
  });
}

function mergeRemoteWithLocal(remoteProducts) {
  const enriched = remoteProducts.filter(isRealPublicProduct).map((fp) => {
    const matched = matchLocalProduct(fp, normalizedLocalProducts);

    const isExternalUpload =
      typeof fp.image_url === 'string' &&
      (fp.image_url.startsWith('http://') ||
        fp.image_url.startsWith('https://') ||
        fp.image_url.startsWith('data:'));

    const localImage = matched?.gallery?.[0] || matched?.image || '';
    const localGallery = matched?.gallery?.length > 0 ? matched.gallery : localImage ? [localImage] : [];
    const safeRemoteImg = isUsableImageUrl(fp.image_url) ? fp.image_url : '';
    const safeRemoteGallery = Array.isArray(fp.gallery) ? fp.gallery.filter(isUsableImageUrl) : [];
    const resolvedImage = isExternalUpload ? fp.image_url : localImage || safeRemoteImg || '';
    const resolvedGallery =
      localGallery.length > 0
        ? localGallery
        : safeRemoteGallery.length > 0
        ? safeRemoteGallery
        : resolvedImage
        ? [resolvedImage]
        : [];

    const fpClean = cleanStr(fp.name || fp.title);
    const isGenericDuplicateTitle =
      fpClean === 'laundrypodsclothstainremovingpods' ||
      fpClean === 'panchalohapolishedringtraditionalsacredringsize22';
    const resolvedName =
      isGenericDuplicateTitle && matched?.name
        ? matched.name
        : sanitizeProductText(fp.name || fp.title || matched?.name || 'Product');

    const merged = {
      ...matched,
      ...fp,
      name: resolvedName,
      brand: sanitizeProductText(fp.brand || matched?.brand || ''),
      gtin: String(fp.gtin || matched?.gtin || '').trim(),
      description: sanitizeProductText(fp.description || matched?.description || ''),
      category: normalizeCategory(fp.category || matched?.category),
      image_url: resolvedImage,
      image: resolvedImage,
      gallery: resolvedGallery,
      sizes: Array.isArray(fp.sizes) && fp.sizes.length > 0 ? fp.sizes : matched?.sizes || [],
      colors: Array.isArray(fp.colors) && fp.colors.length > 0 ? fp.colors : matched?.colors || [],
      variants:
        Array.isArray(fp.variants) && fp.variants.length > 0
          ? fp.variants
          : matched?.variants || [],
      freeShipping:
        fp.freeShipping !== undefined ? fp.freeShipping : matched?.freeShipping !== false,
    };

    return normalizeProduct(merged);
  });

  // Live API is the source of truth when reachable: do NOT re-inject deleted/inactive
  // local products (keeps storefront and /sitemap.xml strictly in sync with Django DB).
  return sortNewestFirst(enriched);
}

// Module-level in-memory SWR cache + single-flight request deduplication
// Prevents thundering-herd calls to Django under concurrent traffic and keeps
// SSR responses sub-100ms on small/free hosting plans.
const CACHE_FRESH_MS = 10 * 60 * 1000; // 10 min fresh
const CACHE_STALE_MS = 60 * 60 * 1000; // 60 min stale-while-revalidate
let cachedCatalog = null;
let cachedCatalogIsFallback = false;
let cacheTimestamp = 0;
let inFlightCatalogPromise = null;
const productMissCache = new Map(); // id -> { value, ts }
const MISS_TTL_MS = 5 * 60 * 1000;

// The backend host sleeps when idle and needs up to a minute to wake. A build can wait
// for it; a running server should not.
const IS_BUILD = process.env.NEXT_PHASE === 'phase-production-build';
const API_TIMEOUT_MS = IS_BUILD ? 60 * 1000 : 10 * 1000;
const CATALOG_ATTEMPTS = IS_BUILD ? 2 : 1;

async function fetchApi(path) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), API_TIMEOUT_MS);
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      signal: controller.signal,
      next: { revalidate: 1800 },
      headers: { Accept: 'application/json' },
    });
    return { status: res.status, data: res.ok ? await res.json() : null };
  } finally {
    clearTimeout(timeout);
  }
}

async function fetchRemoteCatalogOnce() {
  if (inFlightCatalogPromise) return inFlightCatalogPromise;

  inFlightCatalogPromise = (async () => {
    try {
      for (let attempt = 1; attempt <= CATALOG_ATTEMPTS; attempt += 1) {
        try {
          const { data } = await fetchApi('/products');
          if (Array.isArray(data) && data.length > 0) {
            const merged = mergeRemoteWithLocal(data);
            cachedCatalog = merged;
            cachedCatalogIsFallback = false;
            cacheTimestamp = Date.now();
            return merged;
          }
        } catch {
          // Backend cold start or timeout: retry, then keep existing cache or fall back
        }
      }
    } finally {
      inFlightCatalogPromise = null;
    }

    if (cachedCatalog && cachedCatalog.length > 0) {
      return cachedCatalog;
    }
    const local = getLocalCatalog();
    cachedCatalog = local;
    cachedCatalogIsFallback = true;
    cacheTimestamp = Date.now() - CACHE_FRESH_MS + 15 * 1000; // retry live API in ~15s
    return local;
  })();

  return inFlightCatalogPromise;
}

/**
 * Fetch the full public product catalog on the server with in-memory SWR cache
 * and single-flight coalescing (instant <1ms reads under traffic spikes).
 */
export async function getServerCatalog() {
  const now = Date.now();
  const age = now - cacheTimestamp;

  if (cachedCatalog && age < CACHE_FRESH_MS) {
    return cachedCatalog;
  }

  if (cachedCatalog && age < CACHE_STALE_MS) {
    // Serve stale immediately; refresh in background (single-flight)
    void fetchRemoteCatalogOnce();
    return cachedCatalog;
  }

  return fetchRemoteCatalogOnce();
}

/**
 * Catalog for pages that are cached (ISR). If only the bundled fallback is available on
 * a running server this throws, so Next.js keeps serving the last good page and retries
 * instead of overwriting it with fallback data.
 */
export async function getLiveCatalog() {
  const catalog = await getServerCatalog();
  if (cachedCatalogIsFallback && !IS_BUILD) {
    throw new Error('Product API unavailable: keeping the last generated page.');
  }
  return catalog;
}

/**
 * Fetch a single product by ID for SSR product detail pages & generateMetadata.
 * Uses the cached catalog first so pages do NOT trigger duplicate API requests.
 */
export async function getServerProductById(id, preloadedCatalog = null) {
  if (!id) return null;
  const idStr = String(id).trim();
  if (!idStr) return null;

  const catalog = preloadedCatalog || (await getServerCatalog());
  const foundInCatalog = catalog.find((p) => String(p.id) === idStr);
  if (foundInCatalog) return foundInCatalog;

  const missed = productMissCache.get(idStr);
  if (missed && Date.now() - missed.ts < MISS_TTL_MS) {
    return missed.value;
  }

  // Direct backend lookup only if a brand-new product is missing from the cached catalog
  let result;
  try {
    result = await fetchApi(`/products/${encodeURIComponent(idStr)}`);
  } catch {
    result = { status: 0, data: null };
  }

  // An outage is not proof that the product is gone: never cache it as a 404.
  if (result.status === 0 || result.status >= 500) {
    if (IS_BUILD) return null;
    throw new Error(`Product API unavailable while loading product ${idStr}.`);
  }

  if (result.data?.id != null) {
    const exact = mergeRemoteWithLocal([result.data]).find((p) => String(p.id) === idStr);
    if (exact) {
      productMissCache.set(idStr, { value: exact, ts: Date.now() });
      return exact;
    }
  }

  productMissCache.set(idStr, { value: null, ts: Date.now() });
  return null;
}

/**
 * Return unique categories with slugs, counts, and representative images.
 */
export function getCategoriesFromProducts(products) {
  const map = new Map();
  for (const p of products) {
    const cat = normalizeCategory(p.category);
    const slug = slugifyCategory(cat);
    if (!slug) continue;
    if (!map.has(slug)) {
      map.set(slug, {
        name: cat,
        slug,
        count: 0,
        image: p.image_url || p.image || p.gallery?.[0] || '',
      });
    }
    map.get(slug).count += 1;
  }
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
}
