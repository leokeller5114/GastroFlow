import OrderDemo from './order-demo';

const features = [
  {
    number: '01',
    title: 'QR-Code scannen',
    text: 'Der Gast scannt den QR-Code direkt am Tisch – ohne App und ohne Wartezeit.',
  },
  {
    number: '02',
    title: 'Digital bestellen',
    text: 'Die Speisekarte öffnet sich sofort. Auswahl treffen, Bestellung senden, fertig.',
  },
  {
    number: '03',
    title: 'Einfach auswerten',
    text: 'Alle Verkäufe werden erfasst und übersichtlich für das Restaurant zusammengefasst.',
  },
];

const included = [
  'Digitale Speisekarte für jedes Smartphone',
  'QR-Codes für die Tische',
  'Direkte Bestellannahme ohne Kellnerweg',
  'Erfassung aller verkauften Produkte',
  'Regelmäßige, klare Zusammenfassungen',
];

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Gastro Flow Startseite">
          <span className="brand-mark">GF</span>
          <span>Gastro Flow</span>
        </a>
        <nav aria-label="Hauptnavigation">
          <a href="#ablauf">So funktioniert’s</a>
          <a href="#vorteile">Vorteile</a>
          <a href="#preis">Preis</a>
        </nav>
        <a className="header-cta" href="#kontakt">Kontakt</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span /> Digital bestellen. Besser bewirten.</div>
          <h1>Mehr Bestellungen.<br /><em>Weniger Warten.</em></h1>
          <p className="hero-lead">
            Mit Gastro Flow bestellen deine Gäste direkt am Tisch per QR-Code – schnell,
            intuitiv und ganz ohne App. Du sparst Wege und behältst jeden Verkauf im Blick.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#kontakt">Jetzt beraten lassen <span>↗</span></a>
            <a className="button button-secondary" href="#ablauf">So funktioniert’s <span>↓</span></a>
          </div>
          <div className="hero-proof">
            <div><strong>249 €</strong><span>pro Monat</span></div>
            <i />
            <p>Ein System für digitale Bestellungen<br />und klare Verkaufsdaten.</p>
          </div>
        </div>

        <div className="hero-stage" aria-label="Vorschau der digitalen Speisekarte und Auswertung">
          <div className="stage-glow" />
          <div className="dashboard-card">
            <div className="dash-top">
              <div>
                <span>Heute</span>
                <strong>Restaurant Übersicht</strong>
              </div>
              <span className="live-dot">Live</span>
            </div>
            <div className="dash-stats">
              <div><span>Bestellungen</span><strong>48</strong><small>↑ 12 %</small></div>
              <div><span>Umsatz</span><strong>1.284 €</strong><small>heute</small></div>
            </div>
            <div className="chart" aria-hidden="true">
              {[34, 52, 43, 69, 58, 84, 73, 92].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </div>

          <div className="phone">
            <div className="phone-speaker" />
            <div className="phone-screen">
              <div className="menu-head">
                <span className="mini-logo">GF</span>
                <span>•••</span>
              </div>
              <p className="menu-kicker">Guten Appetit</p>
              <h2>Was darf es<br />heute sein?</h2>
              <div className="menu-tabs"><b>Beliebt</b><span>Hauptgerichte</span></div>
              <div className="menu-item">
                <div className="food food-one" aria-hidden="true">🍝</div>
                <div><strong>Pasta Verde</strong><span>Frisch &amp; hausgemacht</span><b>14,90 €</b></div>
                <button aria-label="Pasta Verde hinzufügen">+</button>
              </div>
              <div className="menu-item">
                <div className="food food-two" aria-hidden="true">🥗</div>
                <div><strong>Garden Bowl</strong><span>Knackig &amp; regional</span><b>12,50 €</b></div>
                <button aria-label="Garden Bowl hinzufügen">+</button>
              </div>
              <div className="cart-bar"><span>2 Artikel</span><strong>Bestellung ansehen</strong></div>
            </div>
          </div>

          <div className="qr-card">
            <div className="qr-code" aria-hidden="true" />
            <div><strong>Scannen &amp;<br />bestellen</strong><span>Tisch 12</span></div>
          </div>
        </div>
      </section>

      <section className="signal-strip" aria-label="Kernvorteile">
        <div><span>01</span> Kein App-Download</div>
        <div><span>02</span> Direkt am Tisch</div>
        <div><span>03</span> Daten inklusive</div>
      </section>

      <section className="process section" id="ablauf">
        <div className="section-intro">
          <div className="eyebrow"><span /> Einfacher Ablauf</div>
          <h2>Vom QR-Code zur<br /><em>Bestellung in Sekunden.</em></h2>
          <p>So einfach, dass deine Gäste sofort loslegen können – und dein Team direkt entlastet wird.</p>
        </div>
        <div className="process-grid">
          {features.map((feature) => (
            <article className="process-card" key={feature.number}>
              <span className="step-number">{feature.number}</span>
              <div className={`step-icon step-icon-${feature.number}`} aria-hidden="true">
                {feature.number === '01' ? '⌗' : feature.number === '02' ? '☝' : '↗'}
              </div>
              <h3>{feature.title}</h3>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="demo-section section" id="demo">
        <div className="demo-intro">
          <div>
            <div className="eyebrow"><span /> Gastro Flow erleben</div>
            <h2>Eine Bestellung.<br /><em>Zwei Ansichten. Null Umwege.</em></h2>
          </div>
          <p>
            Teste den Ablauf direkt: Stelle links am Tisch ein Gericht zusammen und sende es ab.
            Rechts landet die Bestellung sofort und mit allen Sonderwünschen in der Küche.
          </p>
        </div>
        <OrderDemo />
      </section>

      <section className="benefits section" id="vorteile">
        <div className="benefits-visual">
          <div className="receipt-card">
            <div className="receipt-head"><span>Gastro Flow</span><b>Wochenübersicht</b></div>
            <div className="receipt-total"><span>Gesamtumsatz</span><strong>8.420 €</strong><small>+ 14,8 % zur Vorwoche</small></div>
            <div className="receipt-bars">
              {[44, 62, 51, 76, 69, 88, 72].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
            <div className="receipt-list">
              <div><span>Meistbestellt</span><strong>Pasta Verde</strong><b>86×</b></div>
              <div><span>Stärkster Tag</span><strong>Samstag</strong><b>1.940 €</b></div>
            </div>
          </div>
          <div className="insight-tag"><span>↗</span><div><b>Alles im Blick</b><small>Automatisch ausgewertet</small></div></div>
        </div>
        <div className="benefits-copy">
          <div className="eyebrow light"><span /> Mehr als nur bestellen</div>
          <h2>Verstehen, was in deinem<br /><em>Restaurant wirklich läuft.</em></h2>
          <p>Gastro Flow speichert die Daten deiner Verkäufe und fasst sie verständlich zusammen. So erkennst du, was gut läuft – ohne Listen, ohne Rätselraten.</p>
          <ul>
            <li><span>✓</span><div><strong>Weniger Laufwege</strong><p>Bestellungen kommen digital an und entlasten dein Team.</p></div></li>
            <li><span>✓</span><div><strong>Mehr Überblick</strong><p>Verkäufe und beliebte Produkte werden transparent.</p></div></li>
            <li><span>✓</span><div><strong>Bessere Entscheidungen</strong><p>Regelmäßige Zusammenfassungen zeigen dir klare Trends.</p></div></li>
          </ul>
        </div>
      </section>

      <section className="pricing section" id="preis">
        <div className="pricing-copy">
          <div className="eyebrow"><span /> Ein Preis. Alles drin.</div>
          <h2>Einfach digital starten.<br /><em>Ohne komplizierte Pakete.</em></h2>
          <p>Die Komplettlösung für Restaurants, die Service einfacher machen und ihre Verkäufe besser verstehen wollen.</p>
        </div>
        <div className="price-card">
          <div className="price-top">
            <div><span>Gastro Flow Komplett</span><strong>249 €</strong><small>pro Monat</small></div>
            <span className="price-badge">Alles inklusive</span>
          </div>
          <div className="included-grid">
            {included.map((item) => <div key={item}><span>✓</span>{item}</div>)}
          </div>
          <a className="button button-dark" href="#kontakt">Unverbindlich anfragen <span>↗</span></a>
        </div>
      </section>

      <section className="contact section" id="kontakt">
        <div className="contact-copy">
          <div className="eyebrow light"><span /> Bereit für Gastro Flow?</div>
          <h2>Lass uns dein Restaurant<br /><em>digital nach vorne bringen.</em></h2>
          <p>Du möchtest sehen, wie Gastro Flow zu deinem Betrieb passt? Melde dich einfach direkt – wir besprechen alles persönlich und unverbindlich.</p>
        </div>
        <div className="contact-card">
          <p>Dein direkter Kontakt</p>
          <a href="mailto:leokeller5114@gmail.com">
            <span className="contact-icon">@</span>
            <span><small>E-Mail</small><strong>leokeller5114@gmail.com</strong></span>
            <b>↗</b>
          </a>
          <a href="tel:+4917644765369">
            <span className="contact-icon">☎</span>
            <span><small>Telefon</small><strong>+49 176 4476 5369</strong></span>
            <b>↗</b>
          </a>
          <a className="contact-button" href="mailto:leokeller5114@gmail.com?subject=Interesse%20an%20Gastro%20Flow">Nachricht schreiben <span>→</span></a>
        </div>
      </section>

      <footer>
        <a className="brand footer-brand" href="#top"><span className="brand-mark">GF</span><span>Gastro Flow</span></a>
        <p>Digitale Bestellungen. Klare Daten. Mehr Flow.</p>
        <a href="#top">Nach oben ↑</a>
      </footer>
    </main>
  );
}
