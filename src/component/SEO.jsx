import React from 'react';
import { Helmet } from 'react-helmet-async';

const SITE_NAME = 'Eacyclic';
const SITE_URL = 'https://eacyclic.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;

const normalizeCanonical = (canonical, ogUrl) => {
  if (canonical) return canonical;
  if (ogUrl) return ogUrl;
  if (typeof window !== 'undefined') {
    const pathname = window.location.pathname === '/' ? '/' : window.location.pathname.replace(/\/+$/, '');
    return `${SITE_URL}${pathname}`;
  }
  return `${SITE_URL}/`;
};

/**
 * SEO component — supports:
 * - Dynamic title / description / keywords
 * - Open Graph & Twitter Card
 * - Clean Canonical URL & hreflang (prevents duplicate content / query param leaks)
 * - JSON-LD Structured Data:
 *    • Product (Google Shopping / rich product snippets)
 *    • BreadcrumbList
 *    • ItemList (category / listing pages)
 *    • FAQPage (FAQ rich results)
 *    • WebPage / CollectionPage / AboutPage / ContactPage
 */
const SEO = ({
  title,
  description,
  keywords,
  ogImage,
  ogUrl,
  ogType = 'website',
  canonical,
  pageType,
  product,
  breadcrumbs,
  itemList,
  faqItems,
  noIndex = false,
}) => {
  const pageUrl = normalizeCanonical(canonical, ogUrl);
  const pageImage = ogImage || DEFAULT_IMAGE;
  const isDefaultImage = pageImage === DEFAULT_IMAGE;
  const fullTitle = title?.includes(SITE_NAME) ? title : `${title} | ${SITE_NAME}`;

  const buildProductSchema = (p) => {
    if (!p) return null;
    const name = p.name || p.title;
    const price = p.offerPrice || p.price || 0;
    const image = p.image_url || p.image || (p.gallery && p.gallery[0]) || DEFAULT_IMAGE;
    const desc = p.description || p.content || `Buy ${name} online at Eacyclic`;

    return {
      '@context': 'https://schema.org/',
      '@type': 'Product',
      name,
      description: desc,
      image: [image, ...(p.gallery || [])].filter(Boolean),
      sku: `EACY-${p.id}`,
      brand: {
        '@type': 'Brand',
        name: SITE_NAME,
      },
      offers: {
        '@type': 'Offer',
        url: `${SITE_URL}/product-view/${p.id}`,
        priceCurrency: 'INR',
        price: Number(price).toFixed(2),
        availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
        seller: {
          '@type': 'Organization',
          '@id': `${SITE_URL}/#organization`,
          name: SITE_NAME,
        },
        shippingDetails: {
          '@type': 'OfferShippingDetails',
          shippingRate: {
            '@type': 'MonetaryAmount',
            value: p.freeShipping === false ? '49' : '0',
            currency: 'INR',
          },
          deliveryTime: {
            '@type': 'ShippingDeliveryTime',
            handlingTime: { '@type': 'QuantitativeValue', minValue: 0, maxValue: 1, unitCode: 'DAY' },
            transitTime: { '@type': 'QuantitativeValue', minValue: 1, maxValue: 5, unitCode: 'DAY' },
          },
        },
      },
    };
  };

  const buildBreadcrumbSchema = (crumbs) => {
    if (!crumbs || crumbs.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((crumb, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: crumb.name,
        item: `${SITE_URL}${crumb.path}`,
      })),
    };
  };

  const buildItemListSchema = (items) => {
    if (!items || items.length === 0) return null;
    return {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      name: fullTitle,
      numberOfItems: items.length,
      itemListElement: items.slice(0, 20).map((item, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        url: `${SITE_URL}/product-view/${item.id}`,
        name: item.name || item.title,
      })),
    };
  };

  const buildFaqSchema = (faqs) => {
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
  };

  const buildWebPageSchema = () => {
    if (!pageType || noIndex) return null;
    return {
      '@context': 'https://schema.org',
      '@type': pageType,
      name: fullTitle,
      description,
      url: pageUrl,
      inLanguage: 'en-IN',
      isPartOf: {
        '@id': `${SITE_URL}/#website`,
      },
      about: {
        '@id': `${SITE_URL}/#organization`,
      },
    };
  };

  const productSchema = buildProductSchema(product);
  const breadcrumbSchema = buildBreadcrumbSchema(breadcrumbs);
  const itemListSchema = buildItemListSchema(itemList);
  const faqSchema = buildFaqSchema(faqItems);
  const webPageSchema = buildWebPageSchema();

  return (
    <Helmet>
      {/* ── Core ────────────────────────────────── */}
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex, nofollow'
            : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1'
        }
      />
      {!noIndex && <link rel="canonical" href={pageUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="en-in" href={pageUrl} />}
      {!noIndex && <link rel="alternate" hrefLang="x-default" href={pageUrl} />}

      {/* ── Open Graph (Facebook / WhatsApp) ────── */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={product ? 'product' : ogType} />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:title" content={fullTitle} />
      {description && <meta property="og:description" content={description} />}
      <meta property="og:image" content={pageImage} />
      {isDefaultImage && <meta property="og:image:width" content="1200" />}
      {isDefaultImage && <meta property="og:image:height" content="630" />}
      <meta property="og:locale" content="en_IN" />
      {product && (
        <meta property="product:price:amount" content={product.offerPrice || product.price} />
      )}
      {product && <meta property="product:price:currency" content="INR" />}

      {/* ── Twitter Card ─────────────────────────── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={pageUrl} />
      <meta name="twitter:title" content={fullTitle} />
      {description && <meta name="twitter:description" content={description} />}
      <meta name="twitter:image" content={pageImage} />

      {/* ── Structured Data (JSON-LD) ────────────── */}
      {webPageSchema && (
        <script type="application/ld+json">{JSON.stringify(webPageSchema)}</script>
      )}
      {productSchema && (
        <script type="application/ld+json">{JSON.stringify(productSchema)}</script>
      )}
      {breadcrumbSchema && (
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      )}
      {itemListSchema && (
        <script type="application/ld+json">{JSON.stringify(itemListSchema)}</script>
      )}
      {faqSchema && (
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      )}
    </Helmet>
  );
};

export default SEO;
