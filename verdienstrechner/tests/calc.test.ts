// Läuft mit dem eingebauten Test-Runner von Node 22 (npm test), ohne Zusatzpakete.
import { describe, it } from 'node:test';
import { strictEqual } from 'node:assert/strict';
import { begrenzen, berechne, STANDARD, SZENARIEN } from '../src/calc.ts';

const expect = (ist: unknown) => ({ toBe: (soll: unknown) => strictEqual(ist, soll) });

describe('berechne', () => {
  it('rechnet das Beispiel aus der Vorgabe', () => {
    const r = berechne({ tage: 20, ziel: 20, fixum: 100, termine: 5, quote: 10, provision: 520 });
    expect(r.fixum).toBe(2000);
    expect(r.termineMonat).toBe(100);
    expect(r.abschluesse).toBe(10);
    expect(r.provision).toBe(5200);
    expect(r.gesamt).toBe(7200);
    expect(r.jahr).toBe(86400);
  });

  it('die Standardwerte ergeben das Beispiel', () => {
    expect(berechne(STANDARD).gesamt).toBe(7200);
  });

  it('rundet Abschlüsse auf eine Nachkommastelle', () => {
    // 20 Tage x 3,5 Termine = 70 Termine, 12 % = 8,4 Abschlüsse
    const r = berechne({ tage: 20, ziel: 20, fixum: 100, termine: 3.5, quote: 12, provision: 520 });
    expect(r.termineMonat).toBe(70);
    expect(r.abschluesse).toBe(8.4);
    expect(r.provision).toBe(4368);
  });

  it('zählt nicht mehr Zieltage als Arbeitstage', () => {
    expect(berechne({ ...STANDARD, tage: 10, ziel: 20 }).fixum).toBe(1000);
  });

  it('liefert 0 bei 0 Arbeitstagen', () => {
    expect(berechne({ ...STANDARD, tage: 0, ziel: 0 }).gesamt).toBe(0);
  });

  it('Szenarien liefern die erwarteten Summen', () => {
    const mit = (id: string) => berechne({ ...STANDARD, ...SZENARIEN.find((s) => s.id === id)!.werte });
    expect(mit('einstieg').gesamt).toBe(1500 + 4 * 520); // 15 x 100 + 40 Termine x 10 %
    expect(mit('solide').gesamt).toBe(2000 + 12 * 520); // 100 Termine x 12 %
    expect(mit('top').gesamt).toBe(2000 + 27 * 520); // 180 Termine x 15 %
  });
});

describe('begrenzen', () => {
  it('hält Werte in den Grenzen', () => {
    expect(begrenzen('tage', 40)).toBe(22);
    expect(begrenzen('quote', -5)).toBe(0);
    expect(begrenzen('ziel', 18, { tage: 12 })).toBe(12);
  });
  it('rastet Termine auf halbe Schritte', () => {
    expect(begrenzen('termine', 3.3)).toBe(3.5);
  });
  it('ersetzt ungültige Werte durch den Standard', () => {
    expect(begrenzen('provision', Number.NaN)).toBe(520);
  });
});
