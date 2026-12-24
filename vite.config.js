import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from "path"
import fs from "fs"
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

function prerenderPublicRoutesPlugin() {
  const routes = [
    {
      route: '/product',
      title: 'Shop All Products Online – Best Price in Kerala & India | Eacyclic',
      description: 'Browse all products on Eacyclic (eacyclic.com). Best deals on home decor, utilities, furniture, appliances & lifestyle essentials with Cash on Delivery across Kerala & India.',
      canonical: 'https://eacyclic.com/product',
      heading: 'Shop All Products at Eacyclic',
      body: 'Explore curated home decor, kitchen organizers, furniture, appliances, plants, and everyday essentials on Eacyclic (eacyclic.com) with Cash on Delivery across Kerala and India.',
    },
    {
      route: '/about',
      title: 'About Eacyclic – Official Online Store in Kerala & India',
      description: 'Learn about Eacyclic (eacyclic.com), based in Edavannappara, Malappuram, Kerala — making thoughtful home utilities, decor, and everyday products easy to buy across India.',
      canonical: 'https://eacyclic.com/about',
      heading: 'About Eacyclic Official Store',
      body: 'Based in Edavannappara, Malappuram, Kerala, Eacyclic (eacyclic.com) brings thoughtfully chosen home utilities, decor, furniture, and lifestyle products to households across India.',
    },
    {
      route: '/contact',
      title: 'Contact Eacyclic – Customer Support & Order Help',
      description: 'Get in touch with Eacyclic (eacyclic.com). Call +91 98460 07257 or email eacyclic@gmail.com for order tracking, Cash on Delivery, and product support across Kerala & India.',
      canonical: 'https://eacyclic.com/contact',
      heading: 'Contact Eacyclic Customer Support',
      body: 'Need help with an order on Eacyclic (eacyclic.com)? Call +91 98460 07257 or email eacyclic@gmail.com for fast support on Cash on Delivery, shipping, and returns.',
    },
    {
      route: '/faq',
      title: 'Frequently Asked Questions (FAQ) | Eacyclic',
      description: 'Answers about Cash on Delivery, free shipping across Kerala & India, order tracking, 1-click reorders, and 7-day returns at Eacyclic (eacyclic.com).',
      canonical: 'https://eacyclic.com/faq',
      heading: 'Eacyclic Frequently Asked Questions',
      body: 'Find answers about placing Cash on Delivery orders, delivery times across Kerala and India, live order tracking, and our 7-day replacement guarantee at Eacyclic.',
    },
  ];

  const escapeHtml = (str) =>
    str.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  return {
    name: 'prerender-public-routes',
    closeBundle() {
      const distDir = path.resolve(__dirname, 'dist');
      const indexPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(indexPath)) return;

      const template = fs.readFileSync(indexPath, 'utf-8');

      for (const meta of routes) {
        const safeTitle = escapeHtml(meta.title);
        const safeDesc = escapeHtml(meta.description);
        let html = template
          .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
          .replace(/(<meta\s+name="title"\s+content=")[^"]*(")/, `$1${safeTitle}$2`)
          .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
          .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/, `$1${meta.canonical}$2`)
          .replace(/(<meta\s+property="og:title"\s+content=")[^"]*(")/, `$1${safeTitle}$2`)
          .replace(/(<meta\s+property="og:description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
          .replace(/(<meta\s+name="twitter:url"\s+content=")[^"]*(")/, `$1${meta.canonical}$2`)
          .replace(/(<meta\s+name="twitter:title"\s+content=")[^"]*(")/, `$1${safeTitle}$2`)
          .replace(/(<meta\s+name="twitter:description"\s+content=")[^"]*(")/, `$1${safeDesc}$2`)
          .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/, `$1${meta.canonical}$2`)
          .replace(/(<link\s+rel="alternate"\s+hreflang="en-in"\s+href=")[^"]*(")/, `$1${meta.canonical}$2`)
          .replace(/(<link\s+rel="alternate"\s+hreflang="x-default"\s+href=")[^"]*(")/, `$1${meta.canonical}$2`)
          .replace(
            /<h1[^>]*>[\s\S]*?<\/h1>\s*<p[^>]*>[\s\S]*?<\/p>/,
            `<h1 style="font-size:36px;line-height:1.15;margin:0 0 12px;color:#14261c;">${escapeHtml(meta.heading)}</h1>\n        <p style="font-size:16px;line-height:1.6;color:#4b5563;margin:0;">${escapeHtml(meta.body)}</p>`
          );

        const outDir = path.join(distDir, meta.route.replace(/^\//, ''));
        fs.mkdirSync(outDir, { recursive: true });
        fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf-8');
      }
    },
  };
}

export default defineConfig({
  server: {
    port: 5173,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8001',
        changeOrigin: true,
      },
    },
  },
  base: '/',
  plugins: [
    tailwindcss(),
    react(),
    prerenderPublicRoutesPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      input: {
        main: './index.html',
      },
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom', 'react-helmet-async'],
          'ui-vendor': ['framer-motion', 'lucide-react'],
          'charts-vendor': ['recharts'],
        },
      },
    }
  }
})
