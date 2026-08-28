'use client';

import { useState } from 'react';

type MenuItem = {
  id: string;
  name: string;
  description: string;
  price: number;
  icon: string;
  tone: string;
  removable: string[];
};

type CartItem = MenuItem & {
  cartId: number;
  removed: string[];
  allergies: string[];
  note: string;
};

const menuItems: MenuItem[] = [
  {
    id: 'burger',
    name: 'Classic Burger',
    description: 'Rind · Brioche · Haussoße',
    price: 14.9,
    icon: '🍔',
    tone: 'amber',
    removable: ['Salat', 'Tomate', 'Zwiebeln', 'Gurken'],
  },
  {
    id: 'pasta',
    name: 'Pasta Verde',
    description: 'Pesto · Parmesan · Pinienkerne',
    price: 13.5,
    icon: '🍝',
    tone: 'green',
    removable: ['Parmesan', 'Pinienkerne', 'Basilikum'],
  },
  {
    id: 'bowl',
    name: 'Chicken Bowl',
    description: 'Hähnchen · Reis · Gemüse',
    price: 12.9,
    icon: '🥗',
    tone: 'sand',
    removable: ['Feta', 'Tomate', 'Joghurt-Dressing'],
  },
];

const allergyOptions = ['Gluten', 'Laktose', 'Nüsse'];

const formatPrice = (price: number) => `${price.toFixed(2).replace('.', ',')} €`;

export default function OrderDemo() {
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [removed, setRemoved] = useState<string[]>([]);
  const [allergies, setAllergies] = useState<string[]>([]);
  const [note, setNote] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [kitchenOrder, setKitchenOrder] = useState<CartItem[] | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const total = cart.reduce((sum, item) => sum + item.price, 0);
  const kitchenTotal = kitchenOrder?.reduce((sum, item) => sum + item.price, 0) ?? 0;

  const openCustomizer = (dish: MenuItem) => {
    setSelectedDish(dish);
    setRemoved([]);
    setAllergies([]);
    setNote('');
  };

  const toggle = (value: string, values: string[], setValues: (next: string[]) => void) => {
    setValues(values.includes(value) ? values.filter((item) => item !== value) : [...values, value]);
  };

  const addToCart = () => {
    if (!selectedDish) return;
    setCart((current) => [
      ...current,
      {
        ...selectedDish,
        cartId: Date.now(),
        removed,
        allergies,
        note: note.trim(),
      },
    ]);
    setSelectedDish(null);
  };

  const finishOrder = () => {
    if (cart.length === 0) return;
    setKitchenOrder(cart);
    setCart([]);
    setShowDetails(false);
    setIsCompleted(false);
  };

  const resetDemo = () => {
    setKitchenOrder(null);
    setShowDetails(false);
    setIsCompleted(false);
  };

  return (
    <div className="demo-workspace">
      <div className="demo-topline">
        <div><span className="demo-status-dot" /> Live-Demo</div>
        <p>Probiere den Bestellweg selbst aus</p>
        <span>Gastro Flow</span>
      </div>

      <div className="demo-grid">
        <div className="demo-column">
          <div className="demo-column-label">
            <span>01</span>
            <div><strong>Tischansicht</strong><small>Was der Gast sieht</small></div>
          </div>

          <div className="table-display">
            <div className="display-header">
              <span className="display-logo">GF</span>
              <div><small>Willkommen bei</small><strong>Restaurant Verde</strong></div>
              <span className="table-pill">Tisch 12</span>
            </div>

            <div className="display-content">
              <div className="display-title">
                <div><small>Unsere Auswahl</small><h3>Was darf es sein?</h3></div>
                <span>{cart.length} {cart.length === 1 ? 'Artikel' : 'Artikel'} gewählt</span>
              </div>

              <div className="dish-list">
                {menuItems.map((dish) => (
                  <article className="demo-dish" key={dish.id}>
                    <div className={`dish-picture ${dish.tone}`} aria-hidden="true">{dish.icon}</div>
                    <div className="dish-info">
                      <h4>{dish.name}</h4>
                      <p>{dish.description}</p>
                      <strong>{formatPrice(dish.price)}</strong>
                    </div>
                    <button type="button" onClick={() => openCustomizer(dish)}>
                      Hinzufügen <span>+</span>
                    </button>
                  </article>
                ))}
              </div>
            </div>

            <div className="order-footer">
              <div><small>Deine Bestellung</small><strong>{cart.length} Artikel · {formatPrice(total)}</strong></div>
              <button type="button" disabled={cart.length === 0} onClick={finishOrder}>
                Bestellung abschließen <span>→</span>
              </button>
            </div>

            {selectedDish && (
              <div className="customizer" role="dialog" aria-modal="true" aria-label={`${selectedDish.name} anpassen`}>
                <div className="customizer-head">
                  <div className={`dish-picture ${selectedDish.tone}`} aria-hidden="true">{selectedDish.icon}</div>
                  <div><small>Gericht anpassen</small><h4>{selectedDish.name}</h4></div>
                  <button type="button" onClick={() => setSelectedDish(null)} aria-label="Anpassung schließen">×</button>
                </div>

                <div className="customizer-body">
                  <div className="option-group">
                    <div><strong>Was möchtest du nicht?</strong><small>Optional · Mehrfachauswahl möglich</small></div>
                    <div className="option-chips">
                      {selectedDish.removable.map((item) => (
                        <button
                          type="button"
                          className={removed.includes(item) ? 'selected' : ''}
                          aria-pressed={removed.includes(item)}
                          key={item}
                          onClick={() => toggle(item, removed, setRemoved)}
                        >
                          {removed.includes(item) ? '✓ ' : 'Ohne '}{item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="option-group allergy-group">
                    <div><strong>Allergien oder Unverträglichkeiten?</strong><small>Der Hinweis wird direkt an die Küche übertragen</small></div>
                    <div className="option-chips">
                      {allergyOptions.map((item) => (
                        <button
                          type="button"
                          className={allergies.includes(item) ? 'selected warning' : ''}
                          aria-pressed={allergies.includes(item)}
                          key={item}
                          onClick={() => toggle(item, allergies, setAllergies)}
                        >
                          {allergies.includes(item) ? '⚠ ' : ''}{item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <label className="note-field">
                    <span>Weiterer Wunsch</span>
                    <input
                      value={note}
                      onChange={(event) => setNote(event.target.value)}
                      placeholder="z. B. Soße separat"
                    />
                  </label>
                </div>

                <button className="add-customized" type="button" onClick={addToCart}>
                  Zur Bestellung hinzufügen <strong>{formatPrice(selectedDish.price)}</strong>
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="demo-transfer" aria-hidden="true"><span>→</span><small>sofort</small></div>

        <div className="demo-column kitchen-column">
          <div className="demo-column-label">
            <span>02</span>
            <div><strong>Küchenansicht</strong><small>Was das Team sieht</small></div>
          </div>

          <div className="kitchen-display">
            <div className="kitchen-header">
              <div><span className="kitchen-mark">GF</span><strong>Küchenmonitor</strong></div>
              <span className="kitchen-live"><i /> Live</span>
            </div>

            <div className="kitchen-overview">
              <div><span>Offen</span><strong>{kitchenOrder && !isCompleted ? '1' : '0'}</strong></div>
              <div><span>In Zubereitung</span><strong>2</strong></div>
              <div><span>Heute fertig</span><strong>{isCompleted ? '35' : '34'}</strong></div>
            </div>

            <div className="kitchen-orders">
              <div className="kitchen-list-head"><strong>Neue Bestellungen</strong><span>Automatisch aktualisiert</span></div>

              {!kitchenOrder ? (
                <div className="empty-kitchen">
                  <div className="waiting-rings"><span>↓</span></div>
                  <strong>Warte auf deine Bestellung</strong>
                  <p>Wähle links ein Gericht und schließe die Bestellung ab.</p>
                </div>
              ) : (
                <article className={`kitchen-ticket ${isCompleted ? 'completed' : ''}`}>
                  <div className="ticket-accent" />
                  <div className="ticket-head">
                    <div><span>{isCompleted ? 'Fertiggestellt · gerade eben' : 'Neu · gerade eben'}</span><strong>Tisch 12</strong></div>
                    <b>{isCompleted ? '✓ FERTIG' : 'GF-1042'}</b>
                  </div>
                  <div className="ticket-summary">
                    {kitchenOrder.map((item) => (
                      <div key={item.cartId}><span>1×</span><strong>{item.name}</strong><b>{formatPrice(item.price)}</b></div>
                    ))}
                  </div>
                  <div className="ticket-actions">
                    <span>{kitchenOrder.length} {kitchenOrder.length === 1 ? 'Gericht' : 'Gerichte'} · {formatPrice(kitchenTotal)}</span>
                    <div className="ticket-buttons">
                      <button type="button" onClick={() => setShowDetails((visible) => !visible)}>
                        {showDetails ? 'Details schließen' : 'Genauer ansehen'} <span>{showDetails ? '↑' : '→'}</span>
                      </button>
                      <button
                        className="finish-order"
                        type="button"
                        disabled={isCompleted}
                        onClick={() => {
                          setIsCompleted(true);
                          setShowDetails(false);
                        }}
                      >
                        {isCompleted ? '✓ Abgeschlossen' : 'Bestellung fertig'}
                      </button>
                    </div>
                  </div>

                  {showDetails && (
                    <div className="ticket-details">
                      <div className="details-title"><strong>Sonderwünsche &amp; Allergien</strong><span>Direkt vom Gast</span></div>
                      {kitchenOrder.map((item) => (
                        <div className="detail-item" key={item.cartId}>
                          <strong>1× {item.name}</strong>
                          {item.removed.length > 0 && <p><span>OHNE</span> {item.removed.join(', ')}</p>}
                          {item.allergies.length > 0 && <p className="allergy-note"><span>ALLERGIE</span> {item.allergies.join(', ')}</p>}
                          {item.note && <p><span>WUNSCH</span> {item.note}</p>}
                          {item.removed.length === 0 && item.allergies.length === 0 && !item.note && <small>Keine Änderungen</small>}
                        </div>
                      ))}
                    </div>
                  )}

                  {isCompleted && (
                    <div className="completed-order" role="status">
                      <span>✓</span>
                      <div><strong>Bestellung abgeschlossen</strong><p>Tisch 12 kann jetzt serviert werden.</p></div>
                      <button type="button" onClick={resetDemo}>Demo neu starten</button>
                    </div>
                  )}
                </article>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
