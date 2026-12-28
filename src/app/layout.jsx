import Script from 'next/script';
import '@/index.css';
import '@/App.css';
import '@/assets/style/public.css';
import AppProviders from '@/components/providers/AppProviders';
import StorefrontShell from '@/components/providers/StorefrontShell';
import JsonLd from '@/components/providers/JsonLd';
import { getServerCatalog } from '@/lib/catalog';
import { SITE_NAME, SITE_URL, DEFAULT_IMAGE, buildBrandGraphJsonLd } from '@/lib/seo';

export const viewport = {
  themeColor: '#134e35',
  width: 'device-width',
  initialScale: 1,
};

/**
 * Root metadata intentionally omits `alternates.canonical` so every child route
 * emits its own single unique canonical URL (never a conflicting homepage canonical).
 */
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Eacyclic – Official Online Shopping Store in Kerala & India',
    template: '%s | Eacyclic',
  },
  description:
    'Eacyclic (eacyclic.com) is an online marketplace based in Malappuram, Kerala, connecting buyers with independent sellers across India for home decor, kitchen utilities, furniture, appliances, perfumes, jewellery & everyday essentials with Cash on Delivery.',
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  keywords: [
    'Eacyclic',
    'eacyclic.com',
    'Eacyclic online shopping',
    'Eacyclic store',
    'Eacyclic Kerala',
    'Eacyclic Malappuram',
    'home decor Kerala',
    'home utilities India',
    'cash on delivery shopping Kerala',
    'online shopping India',
  ],
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.png', type: 'image/png' },
      { url: '/favicon.ico' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180' }],
  },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
    images: [
      {
        url: DEFAULT_IMAGE,
        width: 1200,
        height: 630,
        alt: 'Eacyclic Official Online Store',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: [DEFAULT_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  other: {
    'geo.region': 'IN-KL',
    'geo.placename': 'Edavannappara, Malappuram, Kerala, India',
    'apple-mobile-web-app-title': SITE_NAME,
  },
};

export default async function RootLayout({ children }) {
  const initialProducts = await getServerCatalog();
  const brandGraph = buildBrandGraphJsonLd();

  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..700;1,9..144,500..600&family=Poppins:wght@300;400;500;600;700&display=swap"
        />
        <link rel="preconnect" href="https://eacyclic-backend.onrender.com" crossOrigin="" />
        <link rel="dns-prefetch" href="//eacyclic.com" />
        <link rel="dns-prefetch" href="//eacyclic-backend.onrender.com" />
        <JsonLd data={brandGraph} />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-EFZHJ13ZYG"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-EFZHJ13ZYG', {
              page_path: window.location.pathname,
              send_page_view: true
            });
          `}
        </Script>

        <AppProviders initialProducts={initialProducts}>
          <StorefrontShell>{children}</StorefrontShell>
        </AppProviders>
      </body>
    </html>
  );
}
