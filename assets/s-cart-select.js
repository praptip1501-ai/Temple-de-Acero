import { announceCartFeedback, getCartErrorMessage } from '@theme/cart-feedback';

/**
 * <s-cart-select> — "choose what goes to checkout" for the cart drawer.
 *
 * Checkout always takes the whole cart, so an unticked line is moved out of the cart into a
 * "Not in this order" list kept in localStorage, and ticking it again adds it back. Totals and
 * express checkout buttons therefore always match what the shopper selected.
 *
 * Lives inside the cart-drawer partial, so it is re-created after every cart refresh and
 * re-renders the held list on connect.
 *
 * Attributes:
 *   data-cart-add-url    — {{ routes.cart_add_url }}
 *   data-cart-change-url — {{ routes.cart_change_url }}
 *
 * Children:
 *   input[data-cart-select]        — line checkbox carrying data-line-key, data-variant-id,
 *                                    data-quantity, data-selling-plan, data-properties (JSON),
 *                                    data-title, data-variant-title, data-price, data-image, data-url
 *   [data-cart-held]               — wrapper shown only when items are held
 *   [data-cart-held-list]          — list the held rows render into
 *   template[data-cart-held-row]   — row markup with [data-field] hooks
 */
const STORAGE_KEY = 'theme:cart-held';

class CartSelect extends HTMLElement {
  #busy = false;

  connectedCallback() {
    this.addEventListener('change', this.#onChange);
    this.addEventListener('click', this.#onClick);
    this.#render();
  }

  disconnectedCallback() {
    this.removeEventListener('change', this.#onChange);
    this.removeEventListener('click', this.#onClick);
  }

  static #read() {
    try {
      const items = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
      return Array.isArray(items) ? items : [];
    } catch {
      return [];
    }
  }

  static #write(items) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (private mode); the held list just won't persist.
    }
  }

  #onChange = (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) return;
    if (input.matches('[data-cart-select]') && !input.checked) this.#hold(input);
    if (input.matches('[data-cart-held-select]') && input.checked) this.#restore(input);
  };

  #onClick = (event) => {
    const dismiss = event.target instanceof Element ? event.target.closest('[data-cart-held-dismiss]') : null;
    if (!dismiss) return;
    const items = CartSelect.#read().filter((item) => item.uid !== dismiss.dataset.uid);
    CartSelect.#write(items);
    this.#render();
  };

  async #hold(input) {
    if (this.#busy) {
      input.checked = true;
      return;
    }
    const d = input.dataset;
    let properties = {};
    try { properties = JSON.parse(d.properties || '{}') || {}; } catch { properties = {}; }
    const held = {
      uid: `${d.variantId}-${Date.now()}`,
      variantId: Number(d.variantId),
      quantity: Number(d.quantity) || 1,
      sellingPlan: d.sellingPlan ? Number(d.sellingPlan) : null,
      properties,
      title: d.title || '',
      variantTitle: d.variantTitle || '',
      price: d.price || '',
      image: d.image || '',
      url: d.url || '',
    };

    const ok = await this.#post(this.dataset.cartChangeUrl, { id: d.lineKey, quantity: 0 });
    if (!ok) {
      input.checked = true;
      return;
    }
    CartSelect.#write([held, ...CartSelect.#read()]);
    await this.#refresh();
  }

  async #restore(input) {
    if (this.#busy) {
      input.checked = false;
      return;
    }
    const items = CartSelect.#read();
    const held = items.find((item) => item.uid === input.dataset.uid);
    if (!held) return;

    const line = { id: held.variantId, quantity: held.quantity };
    if (held.sellingPlan) line.selling_plan = held.sellingPlan;
    if (held.properties && Object.keys(held.properties).length) line.properties = held.properties;

    const ok = await this.#post(this.dataset.cartAddUrl, { items: [line] });
    if (!ok) {
      input.checked = false;
      return;
    }
    CartSelect.#write(CartSelect.#read().filter((item) => item.uid !== held.uid));
    await this.#refresh();
  }

  async #post(url, body) {
    if (!url) return false;
    this.#busy = true;
    this.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(`${url}.js`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        await announceCartFeedback(data?.description || data?.message || getCartErrorMessage(), { toast: true });
        return false;
      }
      return true;
    } catch (error) {
      await announceCartFeedback(getCartErrorMessage(error), { toast: true });
      return false;
    } finally {
      this.#busy = false;
      this.removeAttribute('aria-busy');
    }
  }

  async #refresh() {
    try {
      await customElements.whenDefined('s-cart');
      await customElements.get('s-cart')?.refreshMountedCarts?.();
    } catch {
      // The cart changed; the next refresh or page load shows it.
    }
    // If this element was not replaced by the refresh, update it in place.
    if (this.isConnected) this.#render();
  }

  #render() {
    const wrapper = this.querySelector('[data-cart-held]');
    const list = this.querySelector('[data-cart-held-list]');
    const template = this.querySelector('template[data-cart-held-row]');
    if (!wrapper || !list || !(template instanceof HTMLTemplateElement)) return;

    const items = CartSelect.#read();
    list.replaceChildren();
    wrapper.hidden = items.length === 0;

    for (const item of items) {
      const row = template.content.firstElementChild?.cloneNode(true);
      if (!(row instanceof HTMLElement)) continue;

      const set = (field, fn) => row.querySelectorAll(`[data-field="${field}"]`).forEach(fn);
      set('title', (el) => { el.textContent = item.title; });
      set('variant', (el) => {
        el.textContent = item.variantTitle;
        el.hidden = !item.variantTitle || item.variantTitle === 'Default Title';
      });
      set('price', (el) => { el.textContent = item.price; });
      set('link', (el) => { if (item.url) el.setAttribute('href', item.url); });
      set('image', (el) => {
        if (item.image && el instanceof HTMLImageElement) el.src = item.image;
        else el.hidden = true;
      });
      set('select', (el) => {
        el.dataset.uid = item.uid;
        const label = (el.dataset.labelTemplate || '').replace('__title__', item.title);
        if (label) el.setAttribute('aria-label', label);
      });
      set('dismiss', (el) => {
        el.dataset.uid = item.uid;
        const label = (el.dataset.labelTemplate || '').replace('__title__', item.title);
        if (label) el.setAttribute('aria-label', label);
      });
      list.append(row);
    }
  }
}

if (!customElements.get('s-cart-select')) customElements.define('s-cart-select', CartSelect);
