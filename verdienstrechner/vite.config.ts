import { defineConfig } from 'vite';

// SITE_URL (z. B. https://verdienst-kischkel.replit.app) macht das Vorschaubild für
// WhatsApp absolut. Ohne SITE_URL bleibt die Adresse relativ.
const site = (process.env.SITE_URL ?? '').replace(/\/$/, '');

export default defineConfig({
  // Läuft auf kischkel-personal.de unter /vertriebs-rechner/
  base: '/vertriebs-rechner/',
  plugins: [
    {
      name: 'site-url',
      transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', site),
    },
  ],
  // Replit zeigt die Vorschau über wechselnde Hostnamen an
  server: { host: '0.0.0.0', port: 5173, allowedHosts: true },
  preview: { host: '0.0.0.0', port: 5173, allowedHosts: true },
});
