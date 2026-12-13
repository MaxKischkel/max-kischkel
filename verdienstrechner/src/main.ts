import './style.css';
import { begrenzen, berechne, GRENZEN, REALISTISCHE_QUOTE, STANDARD, SZENARIEN, type Eingaben } from './calc';
import { euro, ganze, zahl } from './format';

const FELDER = Object.keys(STANDARD) as (keyof Eingaben)[];
const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const reduziert = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Zustand aus der URL ----------
function ausUrl(): Eingaben {
  const q = new URLSearchParams(window.location.search);
  const e = { ...STANDARD };
  const hatZiel = q.has('ziel');
  for (const f of FELDER) {
    const roh = q.get(f);
    if (roh !== null && roh.trim() !== '') e[f] = begrenzen(f, Number(roh.replace(',', '.')));
  }
  if (!hatZiel) e.ziel = e.tage;
  e.ziel = begrenzen('ziel', e.ziel, e);
  return e;
}

let werte = ausUrl();
let urlTimer = 0;
function inUrlSchreiben() {
  window.clearTimeout(urlTimer);
  urlTimer = window.setTimeout(() => {
    const q = new URLSearchParams();
    for (const f of FELDER) q.set(f, String(werte[f]));
    history.replaceState(null, '', `${window.location.pathname}?${q.toString()}`);
  }, 150);
}

// ---------- Hochzählen der Zahlen ----------
const animationen = new Map<HTMLElement, number>();
const aktuell = new Map<HTMLElement, number>();
function zaehle(el: HTMLElement, ziel: number, format: (n: number) => string) {
  const start = aktuell.get(el) ?? ziel;
  aktuell.set(el, ziel);
  const laufend = animationen.get(el);
  if (laufend) cancelAnimationFrame(laufend);
  if (reduziert || start === ziel) { el.textContent = format(ziel); return; }
  const t0 = performance.now();
  const dauer = 450;
  const schritt = (t: number) => {
    const p = Math.min(1, (t - t0) / dauer);
    const k = 1 - Math.pow(1 - p, 3);
    el.textContent = format(p < 1 ? start + (ziel - start) * k : ziel);
    if (p < 1) animationen.set(el, requestAnimationFrame(schritt));
    else animationen.delete(el);
  };
  animationen.set(el, requestAnimationFrame(schritt));
}

// ---------- Felder ----------
const slider = (f: keyof Eingaben) => $<HTMLInputElement>(`r-${f}`);
const nummer = (f: keyof Eingaben) => $<HTMLInputElement>(`n-${f}`);

function fuellung(r: HTMLInputElement) {
  const min = Number(r.min), max = Number(r.max), v = Number(r.value);
  r.style.setProperty('--fuellung', `${max > min ? ((v - min) / (max - min)) * 100 : 0}%`);
}

function feldTexte(f: keyof Eingaben, v: number) {
  const r = slider(f);
  const texte: Record<keyof Eingaben, string> = {
    tage: `${zahl(v)} Arbeitstage`,
    ziel: `${zahl(v)} Tage mit Ziel`,
    fixum: euro(v),
    termine: `${zahl(v)} Termine pro Tag`,
    quote: `${zahl(v)} Prozent`,
    provision: euro(v),
  };
  r.setAttribute('aria-valuetext', texte[f]);
}

function felderZeigen(ausser?: HTMLInputElement) {
  slider('ziel').max = String(werte.tage);
  nummer('ziel').max = String(werte.tage);
  for (const f of FELDER) {
    const r = slider(f), n = nummer(f);
    if (r !== ausser) r.value = String(Math.min(werte[f], Number(r.max)));
    if (n !== ausser) n.value = String(werte[f]);
    fuellung(r);
    feldTexte(f, werte[f]);
  }
}

function realistischBand() {
  const r = slider('quote');
  const band = $('realistisch-band');
  const min = Number(r.min), max = Number(r.max);
  // Daumenbreite berücksichtigen, damit das Band unter den passenden Werten liegt
  const daumen = 28;
  const breite = r.clientWidth - daumen;
  const pos = (v: number) => daumen / 2 + ((v - min) / (max - min)) * breite;
  band.style.left = `${pos(REALISTISCHE_QUOTE.von) - 6}px`;
  band.style.width = `${pos(REALISTISCHE_QUOTE.bis) - pos(REALISTISCHE_QUOTE.von) + 12}px`;
}

// ---------- Ergebnis ----------
function ergebnisZeigen() {
  const r = berechne(werte);
  zaehle($('out-gesamt'), r.gesamt, euro);
  zaehle($('out-jahr'), r.jahr, euro);
  zaehle($('out-fixum'), r.fixum, euro);
  zaehle($('out-provision'), r.provision, euro);
  zaehle($('out-termine'), r.termineMonat, (n) => zahl(Math.round(n * 10) / 10));
  zaehle($('out-abschluesse'), r.abschluesse, (n) => ganze(Math.round(n * 10) / 10));
  $('mini-gesamt').textContent = `${euro(r.gesamt)} / Monat`;
  const summe = r.fixum + r.provision;
  $('balken-fixum').style.width = `${summe > 0 ? (r.fixum / summe) * 100 : 0}%`;
  $('balken-provision').style.width = `${summe > 0 ? (r.provision / summe) * 100 : 0}%`;
  for (const b of document.querySelectorAll<HTMLButtonElement>('[data-szenario]')) {
    const s = SZENARIEN.find((x) => x.id === b.dataset.szenario)!;
    const aktiv = Object.entries(s.werte).every(([k, v]) => werte[k as keyof Eingaben] === v);
    b.setAttribute('aria-pressed', String(aktiv));
  }
}

function setze(f: keyof Eingaben, v: number, quelle?: HTMLInputElement) {
  const vorherTage = werte.tage;
  const zielGekoppelt = werte.ziel === vorherTage;
  werte = { ...werte, [f]: begrenzen(f, v, werte) };
  if (f === 'tage') {
    // Tage mit Ziel folgen den Arbeitstagen, solange beide gleich waren
    werte.ziel = zielGekoppelt ? werte.tage : begrenzen('ziel', werte.ziel, werte);
  }
  felderZeigen(quelle);
  ergebnisZeigen();
  inUrlSchreiben();
}

// ---------- Start ----------
for (const f of FELDER) {
  const g = GRENZEN[f];
  const r = slider(f), n = nummer(f);
  r.min = String(g.min); r.max = String(g.max); r.step = String(g.schritt);
  n.min = String(g.min); n.max = String(g.feldMax); n.step = String(g.schritt);
  r.addEventListener('input', () => setze(f, Number(r.value), r));
  n.addEventListener('input', () => {
    const roh = n.value.replace(',', '.');
    if (roh === '' || Number.isNaN(Number(roh))) return;
    setze(f, Number(roh), n);
  });
  n.addEventListener('blur', () => felderZeigen());
}

for (const b of document.querySelectorAll<HTMLButtonElement>('[data-szenario]')) {
  b.addEventListener('click', () => {
    const s = SZENARIEN.find((x) => x.id === b.dataset.szenario)!;
    werte = { ...werte, ...s.werte };
    werte.ziel = begrenzen('ziel', werte.ziel, werte);
    felderZeigen();
    ergebnisZeigen();
    inUrlSchreiben();
  });
}

$('link-kopieren').addEventListener('click', async () => {
  window.clearTimeout(urlTimer);
  const q = new URLSearchParams();
  for (const f of FELDER) q.set(f, String(werte[f]));
  const link = `${window.location.origin}${window.location.pathname}?${q.toString()}`;
  history.replaceState(null, '', link);
  const status = $('teilen-status');
  try {
    await navigator.clipboard.writeText(link);
    status.textContent = 'Link kopiert. Du kannst ihn jetzt per WhatsApp schicken.';
  } catch {
    window.prompt('Link zum Kopieren:', link);
    status.textContent = '';
  }
  window.setTimeout(() => { status.textContent = ''; }, 4000);
});

// Logo-Platzhalter: ohne /logo.png erscheint der Name als Text
const logo = $<HTMLImageElement>('logo');
const ohneLogo = () => { logo.hidden = true; $('logo-text').hidden = false; };
if (logo.complete && logo.naturalWidth === 0) ohneLogo();
logo.addEventListener('error', ohneLogo);

// Mini-Leiste am Handy, sobald die Ergebniskarte nicht mehr sichtbar ist
if ('IntersectionObserver' in window) {
  const leiste = $('mini-leiste');
  new IntersectionObserver(([e]) => leiste.classList.toggle('sichtbar', !e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 })
    .observe($('ergebnis-karte'));
}

window.addEventListener('resize', realistischBand);
felderZeigen();
ergebnisZeigen();
realistischBand();
inUrlSchreiben();
