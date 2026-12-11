/**
 * <ticker-strip> toggles the ticker's paused state from its pause button.
 * The animation itself is CSS; this element only flips data-paused and keeps
 * the button's pressed state and accessible name in step with it.
 */
class TickerStrip extends HTMLElement {
  connectedCallback() {
    this.toggle = this.querySelector('.ticker__toggle');
    if (!this.toggle) return;
    this.onToggle = () => this.setPaused(!this.hasAttribute('data-paused'));
    this.toggle.addEventListener('click', this.onToggle);
  }

  disconnectedCallback() {
    this.toggle?.removeEventListener('click', this.onToggle);
  }

  setPaused(paused) {
    this.toggleAttribute('data-paused', paused);
    const label = paused ? this.toggle.dataset.labelPlay : this.toggle.dataset.labelPause;
    if (label) this.toggle.setAttribute('aria-label', label);
  }
}

if (!customElements.get('ticker-strip')) {
  customElements.define('ticker-strip', TickerStrip);
}
