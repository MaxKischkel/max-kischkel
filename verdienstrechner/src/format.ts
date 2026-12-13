const euroFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 0 });
const zahlFormat = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 1 });

/** 7200 -> "7.200 €" */
export const euro = (wert: number) => `${euroFormat.format(Math.round(wert))} €`;
/** 7.5 -> "7,5" */
export const zahl = (wert: number) => zahlFormat.format(wert);
/** Abschlüsse als ganze Zahl; bei Kommawerten mit "ca." */
export const ganze = (wert: number) => (Number.isInteger(wert) ? euroFormat.format(wert) : `ca. ${euroFormat.format(Math.round(wert))}`);
