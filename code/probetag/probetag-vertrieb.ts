// Willkommensseite für den Probetag im Vertrieb: /probetag/vertrieb
// Nicht im Menü, nicht bei Google. Den Link direkt an die Probetagler schicken.
// Video: Datei unter public/videos/probetag/ ablegen und hier eintragen. datei: null zeigt "Video folgt".

import type { Video } from '@/content/termin-seite';

export const probetagVertrieb = {
  meta: {
    title: 'Willkommen zum Probetag im Vertrieb | Kischkel Personal',
    description: 'Alles für deinen Probetag im Vertrieb bei Kischkel Personal: wer wir sind, wie wir arbeiten und was dich erwartet.',
  },
  hero: {
    badge: 'Probetag Vertrieb',
    titel: 'Willkommen zu deinem Probetag bei Kischkel Personal.',
    text: 'Schön, dass du dabei bist. Hier findest du alles, was du für deinen Probetag wissen musst: wer wir sind, wie wir arbeiten und was dich erwartet. Nimm dir zehn Minuten Zeit und schau dir vor allem das Video an.',
    video: { titel: 'Willkommen zum Probetag', dauer: null, datei: null } as Video,
  },
  wer: {
    kicker: 'Wer wir sind',
    titel: 'Recruiting-Beratung',
    titelZwei: 'für Ingenieur- und Planungsbüros.',
    text: 'Wir sind keine Personalvermittlung. Wir bauen mit Ingenieur-, Planungs- und Architekturbüros ein eigenes Recruiting auf, damit sie ihre Stellen selbst besetzen, ohne teure Agentur. Unsere Beratung ist über das BAFA förderfähig: Je nach Region übernimmt der Staat 50 oder 80 Prozent des Honorars.',
    fakten: ['Sitz in Düsseldorf', 'Kunden in ganz Deutschland', 'Bis zu 80 % BAFA-Förderung'],
  },
  kunden: {
    kicker: 'Wen du anrufst',
    titel: 'Unsere Kunden.',
    punkte: [
      'Inhabergeführte Ingenieur- und Planungsbüros mit etwa 5 bis 60 Mitarbeitern, zum Beispiel aus TGA, Elektro, Tragwerksplanung, Tiefbau und Bauüberwachung.',
      'Büros mit einer konkreten offenen Stelle, die oft schon seit Wochen unbesetzt ist.',
      'Deine Gesprächspartner sind Geschäftsführer und Inhaber, meist selbst Ingenieure.',
    ],
  },
  weg: {
    kicker: 'Unser Vertrieb',
    titel: 'Vom Anruf zum Kunden.',
    schritte: [
      { titel: 'Anruf', text: 'Du rufst Büros an und vereinbarst einen Termin für eine kostenlose Erstanalyse.' },
      { titel: 'Erstanalyse', text: 'Das Gespräch findet meist zwei bis zehn Tage später statt.' },
      { titel: 'Angebot', text: 'Der Kunde bekommt ein unverbindliches Angebot inklusive Förderung.' },
      { titel: 'Förderantrag', text: 'Gemeinsam mit dem Kunden stellen wir den Antrag beim BAFA.' },
      { titel: 'Start', text: 'Nach dem Bescheid startet die Beratung.' },
    ],
  },
  werte: {
    kicker: 'Wie wir arbeiten',
    titel: 'Unsere Haltung',
    titelZwei: 'im Vertrieb.',
    items: [
      { titel: 'Wir helfen, wir drängen nicht.', text: 'Wir verkaufen nur, wenn wir dem Kunden wirklich helfen können.' },
      { titel: 'Ehrlichkeit vor Abschluss.', text: 'Keine Versprechen, die wir in der Beratung nicht halten können.' },
      { titel: 'Ein Nein ist ein Ergebnis.', text: 'Es ist besser als ein ewiges Vielleicht.' },
      { titel: 'Aktivität schlägt Talent.', text: 'Konstante Calls bringen Ergebnisse.' },
      { titel: 'Jeder Call ist ein Learning.', text: 'Reflektieren, anpassen, besser werden.' },
    ],
  },
  ablauf: {
    kicker: 'Dein Probetag',
    titel: 'So läuft der Tag ab.',
    schritte: [
      'Begrüßung und Einführung: Wir stellen uns vor und zeigen dir unsere Tools und den Gesprächsleitfaden.',
      'Erste Calls gemeinsam: Du hörst bei echten Gesprächen zu und bekommst ein Gefühl für den Ablauf.',
      'Selbst telefonieren: Mit Leitfaden und Unterstützung führst du eigene Gespräche.',
      'Feedback: Zum Abschluss sprechen wir offen darüber, wie der Tag für dich und für uns lief.',
    ],
  },
  vorbereitung: {
    kicker: 'Vorbereitung',
    titel: 'Das brauchst du.',
    punkte: [
      'Einen ruhigen Platz und eine stabile Internetverbindung.',
      'Laptop oder PC mit Headset.',
      'Die Einladung mit Uhrzeit und Link zum Videocall hast du per E-Mail bekommen.',
      'Schau dir vorab das Video oben an und wirf einen Blick auf unsere Website, besonders auf Angebot und FAQ.',
    ],
  },
  faq: {
    kicker: 'Häufige Fragen',
    titel: 'Was Probetagler',
    titelZwei: 'uns oft fragen.',
    items: [
      { q: 'Brauche ich Vertriebserfahrung?', a: 'Erfahrung hilft, ist aber keine Voraussetzung. Wichtiger sind Haltung und Fleiß, denn bei uns gilt: Aktivität schlägt Talent. Den Gesprächsleitfaden und unsere Tools zeigen wir dir am Probetag.' },
      { q: 'Was verkaufen wir genau?', a: 'Keine Kandidaten, sondern Beratung: das 360° Recruiting System und die Arbeitgeber-DNA. Jedes Paket läuft drei Monate und ist bis zu 80 Prozent über das BAFA gefördert.' },
      { q: 'Was ist, wenn ein Gespräch schlecht läuft?', a: 'Das gehört dazu. Eine Ablehnung gilt dem Angebot im Moment, nicht dir als Person. Kurz durchatmen, nächster Call. Erfolge und Learnings teilen wir im Team.' },
      { q: 'Wie geht es nach dem Probetag weiter?', a: 'Wir geben dir ein ehrliches Feedback und melden uns zeitnah mit einer Entscheidung. Wenn du selbst noch Fragen hast, sprich uns jederzeit an.' },
      { q: 'Wen erreiche ich bei Fragen?', a: 'Max Kischkel, Inhaber. Die Kontaktdaten findest du ganz unten auf dieser Seite.' },
    ],
  },
  team: {
    kicker: 'Dein Team',
    titel: 'Mit uns arbeitest du.',
  },
  abschluss: {
    titel: 'Wir freuen uns auf dich.',
    text: 'Bei Fragen vor dem Probetag erreichst du Max direkt:',
  },
};
