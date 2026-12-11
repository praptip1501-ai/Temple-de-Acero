/**
 * <s-sticky-header> — Keeps the header pinned to the top of the viewport, tucks it away while
 * the shopper is actively scrolling, and glides it back down from the top once scrolling stops.
 *
 * The element marks the page-level wrapper it lives in (the ancestor that is a direct child of
 * <body>, normally the header section wrapper) with data-sticky-header-host; config/styles.css
 * makes that host sticky and slides it. State attributes on the host:
 *   data-scrolled — the page has scrolled past the header.
 *   data-hidden   — the header is tucked away mid-scroll.
 *
 * Attributes:
 *   data-idle-delay — ms without a scroll event before the header returns (default 350, long
 *                     enough that the gaps between mouse-wheel notches don't bring it back early).
 */
class StickyHeader extends HTMLElement {
  #ac;
  #host = null;
  #idleTimer = null;
  #frame = 0;

  connectedCallback() {
    this.#ac = new AbortController();
    const { signal } = this.#ac;

    let host = this;
    while (host.parentElement && host.parentElement !== document.body) host = host.parentElement;
    // If the page is wrapped (so the body-level ancestor also holds the page content), stick the section itself.
    const wrapsPage = host.parentElement !== document.body || host.querySelector('main');
    this.#host = wrapsPage ? this.closest('.shopify-section') || this : host;
    this.#host.setAttribute('data-sticky-header-host', '');

    window.addEventListener('scroll', () => this.#onScroll(), { passive: true, signal });
    // Keyboard users tabbing into the header always get it back.
    this.addEventListener('focusin', () => this.#show(), { signal });
    this.#update(false);
  }

  disconnectedCallback() {
    this.#ac?.abort();
    clearTimeout(this.#idleTimer);
    cancelAnimationFrame(this.#frame);
    this.#host?.removeAttribute('data-sticky-header-host');
    this.#host?.removeAttribute('data-hidden');
    this.#host?.removeAttribute('data-scrolled');
  }

  #onScroll() {
    cancelAnimationFrame(this.#frame);
    this.#frame = requestAnimationFrame(() => this.#update(true));

    clearTimeout(this.#idleTimer);
    const delay = Number(this.dataset.idleDelay) || 350;
    this.#idleTimer = setTimeout(() => this.#show(), delay);
  }

  #update(scrolling) {
    const host = this.#host;
    if (!host) return;
    const threshold = this.offsetHeight || 64;
    const scrolled = window.scrollY > threshold;
    host.toggleAttribute('data-scrolled', scrolled);

    if (!scrolled) {
      this.#show();
      return;
    }
    // Never hide while a menu panel is open or focus is inside the header.
    const busy = this.querySelector('[data-open]') || this.contains(document.activeElement);
    if (scrolling && !busy) host.setAttribute('data-hidden', '');
  }

  #show() {
    this.#host?.removeAttribute('data-hidden');
  }
}

if (!customElements.get('s-sticky-header')) {
  customElements.define('s-sticky-header', StickyHeader);
}
