/**
 * <s-collection-views> — Collections page view switcher
 *
 * Buttons target this element with Invoker Commands (`commandfor` = this id, `command` = `--view-grid`,
 * `--view-list` or `--view-large`). The element sets `data-view` on its `[data-views-list]` child, which the
 * section's scoped CSS restyles, and keeps each `[data-view-button]` aria-pressed state in sync.
 *
 * A shopper's choice is remembered on their device (localStorage). In the theme editor the saved choice is
 * ignored so the merchant always sees the default view they picked.
 */
import { transition } from '@theme/view-transition';

const STORAGE_KEY = 'collections-view';
const VIEWS = ['grid', 'list', 'large'];

class SCollectionViews extends HTMLElement {
  #ac;

  connectedCallback() {
    this.#ac = new AbortController();

    if (!window.Shopify?.designMode && this.querySelector('[data-view-button]')) {
      let saved = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {
        saved = null;
      }
      if (VIEWS.includes(saved)) this.#apply(saved);
    }

    this.addEventListener('command', (event) => {
      const match = /^--view-(grid|list|large)$/.exec(event.command);
      if (!match) return;
      this.#change(match[1]);
    }, { signal: this.#ac.signal });
  }

  disconnectedCallback() {
    this.#ac?.abort();
  }

  async #change(view) {
    const list = this.querySelector('[data-views-list]');
    if (!list || list.dataset.view === view) return;

    if (document.documentElement.dataset.motion === 'off') {
      this.#apply(view);
    } else {
      await transition(() => this.#apply(view));
    }

    try {
      localStorage.setItem(STORAGE_KEY, view);
    } catch {
      // Storage can be unavailable (private mode); the view still changes for this visit.
    }
  }

  #apply(view) {
    const list = this.querySelector('[data-views-list]');
    if (!list) return;
    list.dataset.view = view;
    for (const button of this.querySelectorAll('[data-view-button]')) {
      button.setAttribute('aria-pressed', String(button.dataset.viewButton === view));
    }
  }
}

if (!customElements.get('s-collection-views')) {
  customElements.define('s-collection-views', SCollectionViews);
}
