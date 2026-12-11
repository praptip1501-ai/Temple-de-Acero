/**
 * <range-slider> drives the product slider's arrows and progress hairline.
 * Scrolling is native (swipe, trackpad, keyboard on the focusable track); the arrows
 * scroll by one visible page and disable at either end. Smooth scrolling is skipped
 * under reduced motion or when the theme's motion setting is off.
 */
class RangeSlider extends HTMLElement {
  connectedCallback() {
    this.track = this.querySelector('[data-range-track]');
    this.prev = this.querySelector('[data-range-prev]');
    this.next = this.querySelector('[data-range-next]');
    this.fill = this.querySelector('[data-range-progress]');
    if (!this.track) return;

    this.onPrev = () => this.page(-1);
    this.onNext = () => this.page(1);
    this.onScroll = () => {
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => this.update());
    };

    this.prev?.addEventListener('click', this.onPrev);
    this.next?.addEventListener('click', this.onNext);
    this.track.addEventListener('scroll', this.onScroll, { passive: true });
    this.resizeObserver = new ResizeObserver(this.onScroll);
    this.resizeObserver.observe(this.track);
    this.update();
  }

  disconnectedCallback() {
    this.prev?.removeEventListener('click', this.onPrev);
    this.next?.removeEventListener('click', this.onNext);
    this.track?.removeEventListener('scroll', this.onScroll);
    this.resizeObserver?.disconnect();
    cancelAnimationFrame(this.frame);
  }

  get still() {
    return document.documentElement.dataset.motion === 'off' || matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  page(direction) {
    const rtl = getComputedStyle(this.track).direction === 'rtl';
    const distance = this.track.clientWidth * 0.85 * direction * (rtl ? -1 : 1);
    this.track.scrollBy({ left: distance, behavior: this.still ? 'auto' : 'smooth' });
  }

  update() {
    const max = this.track.scrollWidth - this.track.clientWidth;
    const position = Math.abs(this.track.scrollLeft);
    const visible = this.track.scrollWidth ? this.track.clientWidth / this.track.scrollWidth : 1;
    const progress = max > 0 ? visible + (1 - visible) * (position / max) : 1;

    this.style.setProperty('--range-progress', progress.toFixed(3));
    if (this.prev) this.prev.disabled = position <= 2;
    if (this.next) this.next.disabled = max <= 0 || position >= max - 2;
  }
}

if (!customElements.get('range-slider')) {
  customElements.define('range-slider', RangeSlider);
}
