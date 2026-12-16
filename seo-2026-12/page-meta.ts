// Suchmaschinen: Die Website ist freigegeben. true sperrt alle Seiten wieder (noindex).
export const PRELAUNCH_NOINDEX = false;

export const SITE_URL = 'https://kischkel-personal.de';

export const HOME_TITLE = 'Recruiting-Beratung für Unternehmen | Kischkel Personal';
export const HOME_DESCRIPTION = 'Wir bauen mit Ihnen ein eigenes Recruiting auf, damit Sie Stellen selbst besetzen statt Provision an Agenturen zu zahlen. BAFA-förderfähig.';

/** Alle Seiten, die beim Build als fertiges HTML erzeugt werden. index: false = nicht in Google, nicht in der Sitemap. */
export const SEITEN: { pfad: string; datei: string; index: boolean }[] = [
  { pfad: '/', datei: 'index.html', index: true },
  { pfad: '/angebot', datei: 'angebot/index.html', index: true },
  { pfad: '/bewertungen', datei: 'bewertungen/index.html', index: true },
  { pfad: '/impressum', datei: 'impressum/index.html', index: true },
  { pfad: '/datenschutz', datei: 'datenschutz/index.html', index: true },
  { pfad: '/agb', datei: 'agb/index.html', index: true },
  { pfad: '/termin-bestaetigt', datei: 'termin-bestaetigt/index.html', index: false },
  { pfad: '/probetag/vertrieb', datei: 'probetag/vertrieb/index.html', index: false },
  { pfad: '/404', datei: '404.html', index: false },
];

const sauber = (path: string) => path.split(/[?#]/)[0].replace(/\/+$/, '') || '/';

/** Kanonische Adresse: so, wie der Server sie ausliefert (Unterseiten mit Schrägstrich am Ende). */
export function canonicalUrl(path: string) {
  const p = sauber(path);
  return p === '/' ? `${SITE_URL}/` : `${SITE_URL}${p}/`;
}

export function indexierbar(path: string) {
  return !PRELAUNCH_NOINDEX && SEITEN.some((s) => s.index && s.pfad === sauber(path));
}

export function pageMeta(path: string) {
  const clean = sauber(path);
  if (clean === '/') return { title: HOME_TITLE, description: HOME_DESCRIPTION };
  if (clean === '/angebot') return {
    title: 'Beratungspakete für Ihr Recruiting | Kischkel Personal',
    description: 'Zwei Pakete, je drei Monate. Das 360° Recruiting System bringt passende Bewerbungen, die Arbeitgeber-DNA schärft Ihre Arbeitgebermarke. BAFA-förderfähig.',
  };
  if (clean === '/bewertungen') return {
    title: 'Bewertungen und Kundenstimmen | Kischkel Personal',
    description: 'Kunden berichten, wie sie mit Kischkel Personal ihr eigenes Recruiting aufgebaut und offene Stellen selbst besetzt haben. Stimmen aus der Zusammenarbeit.',
  };
  if (clean === '/impressum') return {
    title: 'Impressum | Kischkel Personal',
    description: 'Impressum von Kischkel Personal, Recruiting-Beratung von Max Kischkel aus Düsseldorf. Anschrift, Kontaktdaten und gesetzliche Angaben auf einen Blick.',
  };
  if (clean === '/datenschutz') return {
    title: 'Datenschutzerklärung | Kischkel Personal',
    description: 'Datenschutzerklärung von Kischkel Personal. Welche Daten wir bei Ihrem Besuch und bei einer Anfrage verarbeiten, wofür und welche Rechte Sie haben.',
  };
  if (clean === '/agb') return {
    title: 'Allgemeine Geschäftsbedingungen | Kischkel Personal',
    description: 'Allgemeine Geschäftsbedingungen von Kischkel Personal für Beratungsleistungen. Vertragsschluss, Leistungsumfang, Vergütung, Haftung und Kündigung.',
  };
  if (clean === '/termin-bestaetigt') return {
    title: 'Termin bestätigt | Kischkel Personal',
    description: 'Ihr Termin für die kostenlose Erstanalyse ist gebucht. Hier bereiten Sie sich in wenigen Minuten vor.',
  };
  if (clean === '/probetag/vertrieb') return {
    title: 'Willkommen zum Probetag im Vertrieb | Kischkel Personal',
    description: 'Alles für deinen Probetag im Vertrieb bei Kischkel Personal: wer wir sind, wie wir arbeiten und was dich erwartet.',
  };
  return { title: 'Seite nicht gefunden | Kischkel Personal', description: 'Diese Seite existiert nicht.' };
}

/** sitemap.xml für alle indexierbaren Seiten. */
export function sitemapXml(stand: Date) {
  const tag = stand.toISOString().slice(0, 10);
  const urls = SEITEN.filter((s) => s.index && !PRELAUNCH_NOINDEX).map((s) => {
    const prio = s.pfad === '/' ? '1.0' : ['/impressum', '/datenschutz'].includes(s.pfad) ? '0.3' : '0.8';
    return `  <url>\n    <loc>${canonicalUrl(s.pfad)}</loc>\n    <lastmod>${tag}</lastmod>\n    <priority>${prio}</priority>\n  </url>`;
  });
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`;
}
