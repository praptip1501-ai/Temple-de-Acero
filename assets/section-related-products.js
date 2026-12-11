/**
 * <related-products> fetches Shopify product recommendations through the Section Rendering API when it nears the viewport
 * and swaps in the rendered shelf. If there are none, it stays empty.
 */
class RelatedProducts extends HTMLElement {
  connectedCallback() {
    if (this.children.length || !this.dataset.url) return;
    if (!('IntersectionObserver' in window)) {
      this.#load();
      return;
    }
    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        this.observer.disconnect();
        this.#load();
      },
      { rootMargin: '0px 0px 400px 0px' }
    );
    this.observer.observe(this);
  }

  disconnectedCallback() {
    this.observer?.disconnect();
  }

  async #load() {
    try {
      const response = await fetch(this.dataset.url);
      if (!response.ok) return;
      const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
      const fresh = doc.querySelector('related-products');
      if (fresh && fresh.children.length) this.replaceChildren(...fresh.children);
    } catch (error) {
      console.error('[related-products]', error);
    }
  }
}

if (!customElements.get('related-products')) {
  customElements.define('related-products', RelatedProducts);
}
