/**
 * <s-footer-rail> — The footer's continuously scrolling collection strip. The motion itself is CSS
 * (assets/section-footer.css); this element only flips data-paused from the pause button and keeps the
 * button's accessible name in step. Without this script the strip still runs and pauses on hover and focus.
 */
class FooterRail extends HTMLElement {
  #toggle;
  #onToggle = () => this.#setPaused(!this.hasAttribute('data-paused'));

  connectedCallback() {
    this.#toggle = this.querySelector('.footer-rail__toggle');
    this.#toggle?.addEventListener('click', this.#onToggle);
  }

  disconnectedCallback() {
    this.#toggle?.removeEventListener('click', this.#onToggle);
  }

  #setPaused(paused) {
    this.toggleAttribute('data-paused', paused);
    const label = paused ? this.#toggle.dataset.labelPlay : this.#toggle.dataset.labelPause;
    if (label) this.#toggle.setAttribute('aria-label', label);
  }
}

if (!customElements.get('s-footer-rail')) {
  customElements.define('s-footer-rail', FooterRail);
}
