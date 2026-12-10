import { useState } from 'react';
import { Check, ClipboardList, Phone, Mail, Target } from 'lucide-react';
import { useDocMeta } from '@/components/site/use-doc-meta';
import { Reveal } from '@/components/site/reveal';
import { TerminVideo } from '@/components/site/termin-video';
import { probetagVertrieb as P } from '@/content/probetag-vertrieb';
import { placeholders, teamContent } from '@/content/site';
import './subpages.css';
import './termin-bestaetigt.css';
import './probetag-vertrieb.css';

function initialen(name: string) {
  return name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]?.toUpperCase()).join('');
}

function Fragen() {
  const [offen, setOffen] = useState<Set<number>>(new Set());
  const umschalten = (i: number) => setOffen((alt) => {
    const neu = new Set(alt);
    if (neu.has(i)) neu.delete(i); else neu.add(i);
    return neu;
  });
  return (
    <div className="faq-list">
      {P.faq.items.map((it, i) => {
        const auf = offen.has(i);
        return (
          <div className="faq-item" key={it.q} data-testid={`pt-faq-${i}`}>
            <h3>
              <button type="button" id={`pt-faq-b-${i}`} className="faq-btn" aria-expanded={auf} aria-controls={`pt-faq-p-${i}`} onClick={() => umschalten(i)}>
                <span>{it.q}</span>
                <span className="faq-plus" aria-hidden="true" />
              </button>
            </h3>
            <div id={`pt-faq-p-${i}`} role="region" aria-labelledby={`pt-faq-b-${i}`} aria-hidden={!auf} className="faq-panel" data-open={auf}>
              <div><p>{it.a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Willkommensseite für den Probetag im Vertrieb. Nicht verlinkt, nicht in Suchmaschinen. */
export default function ProbetagVertrieb() {
  useDocMeta(P.meta.title, P.meta.description, true);
  const p = placeholders.ansprechpartner;

  return (
    <>
      <section className="tb2-hero" data-testid="section-probetag-hero">
        <div className="wrap">
          <Reveal className="tb2-kopf">
            <p className="tb2-badge"><Check size={16} strokeWidth={3} aria-hidden="true" /> {P.hero.badge}</p>
            <h1 className="h2 tb2-h1">{P.hero.titel}</h1>
            <p className="tb2-lead">{P.hero.text}</p>
          </Reveal>
          <Reveal delay={80} className="tb2-video-haupt">
            <TerminVideo video={P.hero.video} gross id="probetag" />
          </Reveal>
        </div>
      </section>

      <section className="section bg-greige-50" data-testid="section-probetag-wer">
        <div className="wrap pt-zwei">
          <Reveal>
            <p className="kicker">{P.wer.kicker}</p>
            <h2 className="h2">{P.wer.titel}<span style={{ display: 'block', fontWeight: 400 }}>{P.wer.titelZwei}</span></h2>
            <p className="tb2-text pt-text">{P.wer.text}</p>
            <ul className="pt-fakten">
              {P.wer.fakten.map((f) => <li key={f}><Check size={18} strokeWidth={3} aria-hidden="true" /> {f}</li>)}
            </ul>
          </Reveal>
          <Reveal delay={80} className="tb2-karte">
            <span className="tb2-icon" aria-hidden="true"><Target size={24} /></span>
            <p className="kicker">{P.kunden.kicker}</p>
            <h3 className="tb2-h3">{P.kunden.titel}</h3>
            <ul className="tb2-liste">
              {P.kunden.punkte.map((x) => <li key={x}><Check size={18} strokeWidth={3} aria-hidden="true" />{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper" data-testid="section-probetag-weg">
        <div className="wrap">
          <Reveal className="tb2-zentriert">
            <p className="kicker">{P.weg.kicker}</p>
            <h2 className="h2">{P.weg.titel}</h2>
          </Reveal>
          <ol className="pt-weg">
            {P.weg.schritte.map((s, i) => (
              <Reveal as="li" key={s.titel} delay={i * 60} className="pt-weg-schritt">
                <span className="pt-weg-nr" aria-hidden="true">{i + 1}</span>
                <h3 className="pt-weg-titel">{s.titel}</h3>
                <p className="pt-weg-text">{s.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="section tb2-foerderung on-dark" data-testid="section-probetag-werte">
        <div className="wrap">
          <Reveal className="tb2-zentriert">
            <p className="kicker">{P.werte.kicker}</p>
            <h2 className="h2">{P.werte.titel}<span style={{ display: 'block', fontWeight: 400 }}>{P.werte.titelZwei}</span></h2>
          </Reveal>
          <ul className="pt-werte">
            {P.werte.items.map((w, i) => (
              <Reveal as="li" key={w.titel} delay={i * 60} className="pt-wert">
                <h3 className="pt-wert-titel">{w.titel}</h3>
                <p className="pt-wert-text">{w.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-paper" data-testid="section-probetag-ablauf">
        <div className="wrap tb2-zwei">
          <Reveal className="tb2-karte">
            <span className="tb2-icon" aria-hidden="true"><Check size={24} /></span>
            <p className="kicker">{P.ablauf.kicker}</p>
            <h2 className="tb2-h3">{P.ablauf.titel}</h2>
            <ol className="pt-nummern">
              {P.ablauf.schritte.map((x) => <li key={x}>{x}</li>)}
            </ol>
          </Reveal>
          <Reveal delay={80} className="tb2-karte tb2-karte-dunkel">
            <span className="tb2-icon" aria-hidden="true"><ClipboardList size={24} /></span>
            <p className="kicker">{P.vorbereitung.kicker}</p>
            <h2 className="tb2-h3">{P.vorbereitung.titel}</h2>
            <ul className="tb2-liste pt-liste-hell">
              {P.vorbereitung.punkte.map((x) => <li key={x}><Check size={18} strokeWidth={3} aria-hidden="true" />{x}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section bg-greige-50" data-testid="section-probetag-faq">
        <div className="wrap">
          <Reveal className="tb2-zentriert">
            <p className="kicker">{P.faq.kicker}</p>
            <h2 className="h2">{P.faq.titel}<span style={{ display: 'block', fontWeight: 400 }}>{P.faq.titelZwei}</span></h2>
          </Reveal>
          <Reveal delay={80} className="pt-faq">
            <Fragen />
          </Reveal>
        </div>
      </section>

      <section className="section bg-paper" data-testid="section-probetag-team">
        <div className="wrap">
          <Reveal className="tb2-zentriert">
            <p className="kicker">{P.team.kicker}</p>
            <h2 className="h2">{P.team.titel}</h2>
          </Reveal>
          <ul className="pt-team">
            {teamContent.items.map((m, i) => (
              <Reveal as="li" key={m.name} delay={i * 60} className="pt-person">
                {m.bild
                  ? <img src={m.bild} alt={`${teamContent.bildAlt} ${m.name}`} className="pt-foto" width={160} height={200} loading="lazy" decoding="async" />
                  : <span className="pt-foto pt-foto-leer" aria-hidden="true">{initialen(m.name)}</span>}
                <p className="pt-name">{m.name}</p>
                <p className="pt-rolle">{m.rolle}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="section bg-greige-50" data-testid="section-probetag-abschluss">
        <div className="wrap">
          <Reveal className="tb2-abschluss">
            <h2 className="tb2-h3">{P.abschluss.titel}</h2>
            <p className="tb2-text">{P.abschluss.text}</p>
            <p className="tb2-kontakt">
              {p.telefon && <a href={`tel:${p.telefon.replace(/[^\d+]/g, '').replace(/^0/, '+49')}`}><Phone size={18} aria-hidden="true" /> {p.telefon}</a>}
              {p.email && <a href={`mailto:${p.email}`}><Mail size={18} aria-hidden="true" /> {p.email}</a>}
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
