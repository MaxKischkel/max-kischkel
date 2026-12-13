// Rechenlogik des Verdienstrechners. Keine Abhängigkeit vom Browser, damit sie testbar ist.

export interface Eingaben {
  /** Arbeitstage pro Monat */
  tage: number;
  /** Tage, an denen das Tagesziel erreicht wird (höchstens tage) */
  ziel: number;
  /** Tagesfixum bei erreichtem Ziel in Euro */
  fixum: number;
  /** Gelegte Termine pro Tag */
  termine: number;
  /** Abschlussquote der Termine in Prozent */
  quote: number;
  /** Provision pro Abschluss in Euro */
  provision: number;
}

export interface Ergebnis {
  fixum: number;
  termineMonat: number;
  /** Abschlüsse, auf eine Nachkommastelle gerundet */
  abschluesse: number;
  provision: number;
  gesamt: number;
  jahr: number;
}

export const STANDARD: Eingaben = { tage: 20, ziel: 20, fixum: 100, termine: 5, quote: 10, provision: 520 };

/** Grenzen der Slider. Die Zahlenfelder erlauben bei fixum und provision höhere Werte. */
export const GRENZEN: Record<keyof Eingaben, { min: number; max: number; schritt: number; feldMax: number }> = {
  tage: { min: 0, max: 22, schritt: 1, feldMax: 22 },
  ziel: { min: 0, max: 22, schritt: 1, feldMax: 22 },
  fixum: { min: 0, max: 300, schritt: 5, feldMax: 2000 },
  termine: { min: 0, max: 10, schritt: 0.5, feldMax: 10 },
  quote: { min: 0, max: 30, schritt: 1, feldMax: 30 },
  provision: { min: 0, max: 2000, schritt: 10, feldMax: 20000 },
};

export const REALISTISCHE_QUOTE = { von: 10, bis: 15 };

export const SZENARIEN: { id: string; name: string; werte: Partial<Eingaben> }[] = [
  { id: 'einstieg', name: 'Einstieg', werte: { tage: 20, ziel: 15, termine: 2, quote: 10 } },
  { id: 'solide', name: 'Solide', werte: { tage: 20, ziel: 20, termine: 5, quote: 12 } },
  { id: 'top', name: 'Top', werte: { tage: 20, ziel: 20, termine: 9, quote: 15 } },
];

const runden = (wert: number, stellen: number) => {
  const f = 10 ** stellen;
  return Math.round((wert + Number.EPSILON) * f) / f;
};

/** Hält einen Wert in den erlaubten Grenzen und auf dem Raster der Schrittweite. */
export function begrenzen(feld: keyof Eingaben, wert: number, eingaben?: Pick<Eingaben, 'tage'>): number {
  const g = GRENZEN[feld];
  if (!Number.isFinite(wert)) return STANDARD[feld];
  let max = g.feldMax;
  if (feld === 'ziel' && eingaben) max = Math.min(max, eingaben.tage);
  const v = Math.min(Math.max(wert, g.min), max);
  const schritt = feld === 'termine' ? 0.5 : feld === 'fixum' || feld === 'provision' ? 1 : 1;
  return runden(Math.round(v / schritt) * schritt, 1);
}

export function berechne(e: Eingaben): Ergebnis {
  const zielTage = Math.min(e.ziel, e.tage);
  const fixum = zielTage * e.fixum;
  const termineMonat = runden(e.tage * e.termine, 1);
  const abschluesse = runden((termineMonat * e.quote) / 100, 1);
  const provision = runden(abschluesse * e.provision, 2);
  const gesamt = runden(fixum + provision, 2);
  return { fixum, termineMonat, abschluesse, provision, gesamt, jahr: runden(gesamt * 12, 2) };
}
