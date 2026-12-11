/**
 * <s-wordmark-reveal> — Plays the footer wordmark's letter-by-letter entrance the first time it
 * scrolls into view. The letters themselves are styled in assets/section-footer.css.
 *
 * State attributes:
 *   data-armed    — set on connect when motion is allowed; letters start hidden only once armed,
 *                   so the wordmark stays visible if this script never runs.
 *   data-revealed — set once the wordmark is mostly on screen; letters rise in, staggered.
 */
class WordmarkReveal extends HTMLElement {
  #observer;

  connectedCallback() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || document.documentElement.dataset.motion === 'off' || !('IntersectionObserver' in window)) return;

    this.setAttribute('data-armed', '');
    this.#observer = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      this.setAttribute('data-revealed', '');
      this.#observer?.disconnect();
    }, { threshold: 0.45 });
    this.#observer.observe(this);
  }

  disconnectedCallback() {
    this.#observer?.disconnect();
  }
}

if (!customElements.get('s-wordmark-reveal')) {
  customElements.define('s-wordmark-reveal', WordmarkReveal);
}
