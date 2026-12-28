/**
 * Centralized SEO configuration, keyword generator, category normalization,
 * and JSON-LD structured data builders for Eacyclic (eacyclic.com).
 */

import { BUSINESS_INFO } from '@/data/businessInfo';

export const SITE_NAME = 'Eacyclic';
export const SITE_URL = 'https://eacyclic.com';
export const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  process.env.API_BASE_URL ||
  'https://eacyclic-backend.onrender.com/api'
)
  .split(',')[0]
  .trim();

export const TEST_PRODUCT_NAMES = new Set(['test', '12', 'demo']);
export const TEST_CATEGORIES = new Set(['test', '1111', 'demo']);

const CATEGORY_ALIASES = {
  toys: 'Kids & Toys',
  toy: 'Kids & Toys',
  'kids toys': 'Kids & Toys',
  'kids and toys': 'Kids & Toys',
  'kids & toys': 'Kids & Toys',
  appliances: 'Home Appliances',
  'home appliances': 'Home Appliances',
  'home decor': 'Home Decor',
  'home utilities': 'Home Utilities',
  'traditional jewellery': 'Traditional Jewellery',
  'health & wellness': 'Health & Wellness',
  'stationery & art supplies': 'Stationery & Art Supplies',
};

/**
 * Resolve Next.js StaticImageData object or string to a plain URL string.
 */
export function resolveImgSrc(img) {
  if (!img) return '';
  if (typeof img === 'string') return img;
  if (typeof img === 'object' && typeof img.src === 'string') return img.src;
  return '';
}

/**
 * Convert a relative image path to an absolute https://eacyclic.com URL for OG/Twitter/Schema.
 */
export function toAbsoluteUrl(urlOrPath) {
  const str = resolveImgSrc(urlOrPath).trim();
  if (!str) return DEFAULT_IMAGE;
  if (str.startsWith('http://') || str.startsWith('https://')) return str;
  if (str.startsWith('data:')) return DEFAULT_IMAGE;
  return `${SITE_URL}${str.startsWith('/') ? '' : '/'}${str}`;
}

/**
 * Fix known product copy typos consistently across UI, metadata, and structured data.
 */
export function sanitizeProductText(text) {
  if (!text || typeof text !== 'string') return '';
  return text
    .replace(/Loundry/g, 'Laundry')
    .replace(/loundry/g, 'laundry')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Merge duplicate/alias categories so users and Google see one clean taxonomy.
 */
export function normalizeCategory(rawCategory) {
  const cleaned = sanitizeProductText(rawCategory || '');
  if (!cleaned) return 'Everyday Essentials';
  return CATEGORY_ALIASES[cleaned.toLowerCase()] || cleaned;
}

/**
 * Convert category name to a clean SEO URL slug.
 */
export function slugifyCategory(category) {
  return normalizeCategory(category)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Convert a product name into a clean readable slug fragment (used in keywords/alts/anchors).
 */
export function slugifyText(text) {
  return sanitizeProductText(text)
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Generate a rich, human-readable product keyword set for search engines.
 */
export function buildProductKeywords(product) {
  if (!product) return ['Eacyclic', 'eacyclic.com', 'online shopping Kerala', 'online shopping India'];
  const name = sanitizeProductText(product.name || product.title || 'Product');
  const category = normalizeCategory(product.category);
  const baseTerms = [
    name,
    `${name} price`,
    `buy ${name} online`,
    `${name} Kerala`,
    `${name} India`,
    `${name} Cash on Delivery`,
    category,
    `${category} online`,
    `${category} Kerala`,
    `buy ${category} online India`,
    'Eacyclic',
    'eacyclic.com',
    'Eacyclic online store',
    'Eacyclic Kerala',
    'Malappuram online shopping',
    'Edavannappara online store',
  ];

  // Add individual meaningful tokens from the product title for long-tail matching
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter((w) => w.length >= 4 && !['with', 'from', 'that', 'this', 'pack', 'best'].includes(w.toLowerCase()))
    .slice(0, 6);

  for (const w of words) {
    baseTerms.push(`${w} online India`);
  }

  return Array.from(new Set(baseTerms.filter(Boolean)));
}

/**
 * Truncate text cleanly at a word or sentence boundary so search snippets never cut mid-word.
 */
function truncateAtWord(text, maxLength) {
  const clean = sanitizeProductText(text);
  if (!clean || clean.length <= maxLength) return clean;
  const limit = Math.max(0, maxLength - 3);
  const sliced = clean.slice(0, limit + 1);
  // Prefer ending at a sentence boundary if one falls in the last 40% of the budget
  const lastSentence = Math.max(sliced.lastIndexOf('. '), sliced.lastIndexOf('! '), sliced.lastIndexOf('? '));
  if (lastSentence >= Math.floor(maxLength * 0.6)) {
    return sliced.slice(0, lastSentence + 1).trim();
  }
  const lastSpace = sliced.lastIndexOf(' ');
  let cut = lastSpace > 0 ? sliced.slice(0, lastSpace) : clean.slice(0, limit);
  cut = cut.replace(/[,;:\-–—\s]+$/, '');
  cut = cut.replace(/\s+(?:a|an|the|in|on|at|to|for|of|with|and|or|by|from|as|is)$/i, '').replace(/[,;:\-–—\s]+$/, '');
  return `${cut}...`;
}

/**
 * Build a compelling meta description (~145-160 chars) ending on a clean word/sentence
 * boundary, with accurate price, shipping, and COD details.
 */
export function buildProductDescription(product) {
  if (!product) {
    return 'Shop thoughtfully chosen home decor, kitchen utilities, furniture, and everyday essentials on Eacyclic (eacyclic.com) with Cash on Delivery across Kerala & India.';
  }
  const name = sanitizeProductText(product.name || product.title || 'Product');
  const category = normalizeCategory(product.category);
  const price = Math.round(Number(product.offerPrice ?? product.price ?? 0));
  const rawDesc = sanitizeProductText(product.description || product.content || '');
  const hasFreeShipping = product.freeShipping !== false;
  const pricePart = price > 0 ? `₹${price.toLocaleString('en-IN')}` : '';
  const suffix = pricePart
    ? hasFreeShipping
      ? ` ${pricePart} with free delivery & Cash on Delivery across India.`
      : ` ${pricePart} with Cash on Delivery across India.`
    : hasFreeShipping
    ? ' Free delivery & Cash on Delivery across India.'
    : ' Cash on Delivery across India.';

  const maxTotal = 160;
  if (rawDesc && rawDesc.length >= 40 && rawDesc.toLowerCase() !== name.toLowerCase()) {
    const budget = maxTotal - suffix.length;
    if (budget >= 65) {
      const snippet = truncateAtWord(rawDesc, budget);
      return `${snippet}${suffix}`;
    }
  }

  const shippingPhrase = hasFreeShipping ? 'free delivery, ' : '';
  const fallback = `Buy ${name} (${category})${pricePart ? ` at ${pricePart}` : ''} on Eacyclic. ${shippingPhrase}Cash on Delivery & 7-day returns across India.`;
  return truncateAtWord(fallback, maxTotal);
}

/**
 * Root Organization + OnlineStore + WebSite JSON-LD @graph.
 * Strongly disambiguates the "Eacyclic" brand entity from "acyclic".
 */
export function buildBrandGraphJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Eacyclic',
        ...(BUSINESS_INFO.legalName ? { legalName: BUSINESS_INFO.legalName } : {}),
        alternateName: [
          'eacyclic',
          'eacyclic.com',
          'Eacyclic Store',
          'Eacyclic Online Shopping',
          'Eacyclic Kerala',
          'Eacyclic Malappuram',
        ],
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/apple-touch-icon.png`,
          width: 508,
          height: 491,
        },
        image: DEFAULT_IMAGE,
        description:
          'Eacyclic (eacyclic.com) is an online marketplace based in Edavannappara, Malappuram, Kerala, connecting buyers with independent sellers across India for home decor, kitchen utilities, furniture, appliances, traditional jewellery, perfumes, and everyday essentials with Cash on Delivery.',
        email: 'eacyclic@gmail.com',
        telephone: '+91-9846007257',
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Edavannappara, Malappuram',
          addressRegion: 'KL',
          addressCountry: 'IN',
        },
        contactPoint: {
          '@type': 'ContactPoint',
          telephone: '+91-9846007257',
          email: 'eacyclic@gmail.com',
          contactType: 'customer service',
          areaServed: 'IN',
          availableLanguage: ['English', 'Malayalam'],
        },
        sameAs: ['https://www.instagram.com/eacyclic/'],
      },
      {
        '@type': 'OnlineStore',
        '@id': `${SITE_URL}/#store`,
        name: 'Eacyclic',
        alternateName: ['Eacyclic Online Store', 'eacyclic.com'],
        url: `${SITE_URL}/`,
        image: DEFAULT_IMAGE,
        logo: `${SITE_URL}/apple-touch-icon.png`,
        parentOrganization: { '@id': `${SITE_URL}/#organization` },
        description:
          'Online marketplace connecting buyers with independent sellers across India for home finds, kitchen organizers, furniture, appliances, plants, perfumes, and everyday essentials with Cash on Delivery and 7-day easy returns.',
        currenciesAccepted: 'INR',
        paymentAccepted: 'Cash on Delivery, UPI',
        priceRange: '₹99 - ₹25000',
        areaServed: { '@type': 'Country', name: 'India' },
        sameAs: ['https://www.instagram.com/eacyclic/'],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: 'Eacyclic',
        alternateName: ['eacyclic', 'Eacyclic Store', 'eacyclic.com'],
        url: `${SITE_URL}/`,
        inLanguage: 'en-IN',
        publisher: { '@id': `${SITE_URL}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: {
            '@type': 'EntryPoint',
            urlTemplate: `${SITE_URL}/product?search={search_term_string}`,
          },
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildProductJsonLd(product) {
  if (!product) return null;
  const name = sanitizeProductText(product.name || product.title || 'Product');
  const category = normalizeCategory(product.category);
  const price = Number(product.offerPrice ?? product.price ?? 0);
  const rawImages = [
    toAbsoluteUrl(product.image_url || product.image),
    ...(Array.isArray(product.gallery) ? product.gallery.map(toAbsoluteUrl) : []),
  ].filter(Boolean);
  const images = Array.from(new Set(rawImages));
  const desc = buildProductDescription(product);
  const stockCount = Number(product.stock ?? product.count ?? 10);

  const rawBrand = sanitizeProductText(product.brand || '');
  const rawGtin = String(product.gtin || '').replace(/\D/g, '');
  const gtinField =
    rawGtin.length === 8
      ? { gtin8: rawGtin }
      : rawGtin.length === 12
      ? { gtin12: rawGtin }
      : rawGtin.length === 13
      ? { gtin13: rawGtin }
      : rawGtin.length === 14
      ? { gtin14: rawGtin }
      : product.gtin && String(product.gtin).trim()
      ? { gtin: String(product.gtin).trim() }
      : {};

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name,
    description: desc,
    category,
    image: images.length > 0 ? images : [DEFAULT_IMAGE],
    sku: `EACY-${product.id}`,
    mpn: `EACY-${product.id}`,
    ...gtinField,
    ...(product.country_of_origin
      ? { countryOfOrigin: { '@type': 'Country', name: product.country_of_origin } }
      : {}),
    ...(rawBrand
      ? {
          brand: {
            '@type': 'Brand',
            name: rawBrand,
          },
        }
      : {}),
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/product-view/${product.id}`,
      priceCurrency: 'INR',
      price: price > 0 ? price.toFixed(2) : '0.00',
      itemCondition: 'https://schema.org/NewCondition',
      availability:
        stockCount > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      seller: product.seller_name
        ? { '@type': 'Organization', name: product.seller_name }
        : { '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: SITE_NAME },
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingDestination: {
          '@type': 'DefinedRegion',
          addressCountry: 'IN',
        },
        shippingRate: {
          '@type': 'MonetaryAmount',
          value: product.freeShipping === false ? '49' : '0',
          currency: 'INR',
        },
        deliveryTime: {
          '@type': 'ShippingDeliveryTime',
          handlingTime: {
            '@type': 'QuantitativeValue',
            minValue: 0,
            maxValue: 1,
            unitCode: 'DAY',
          },
          transitTime: {
            '@type': 'QuantitativeValue',
            minValue: 1,
            maxValue: 5,
            unitCode: 'DAY',
          },
        },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'IN',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 7,
        returnMethod: 'https://schema.org/ReturnByMail',
      },
    },
  };
}

export function buildBreadcrumbJsonLd(crumbs) {
  if (!crumbs || crumbs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((crumb, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: crumb.name,
      item: crumb.path.startsWith('http') ? crumb.path : `${SITE_URL}${crumb.path}`,
    })),
  };
}

export function buildItemListJsonLd(title, products) {
  if (!products || products.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: title,
    numberOfItems: products.length,
    itemListElement: products.slice(0, 24).map((p, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${SITE_URL}/product-view/${p.id}`,
      name: sanitizeProductText(p.name || p.title || 'Product'),
    })),
  };
}

export function buildFaqJsonLd(faqs) {
  if (!faqs || faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
