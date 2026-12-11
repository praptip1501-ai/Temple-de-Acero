/**
 * <day-clock> follows the homepage chapters ([data-chapter-time]).
 * It switches the moment a chapter's own timestamp line (.chapter-eyebrow) is fully on screen,
 * and switches back when that line scrolls off the bottom again, so the clock never lags
 * behind the timestamp the visitor is reading. It also fills a hairline by progress through
 * the day, and points each "next chapter" link at the next real chapter so thin bands
 * without a timestamp (such as the ticker) are skipped.
 */
class DayClock extends HTMLElement {
  connectedCallback() {
    this.chapters = [...document.querySelectorAll('[data-chapter-time]')];
    if (this.chapters.length < 2) return;

    this.timeEl = this.querySelector('[data-day-clock-time]');
    this.markers = this.chapters.map((chapter) => chapter.querySelector('.chapter-eyebrow') || chapter);
    this.retargetNextLinks();

    this.onScroll = () => {
      cancelAnimationFrame(this.frame);
      this.frame = requestAnimationFrame(() => this.update());
    };
    window.addEventListener('scroll', this.onScroll, { passive: true });
    window.addEventListener('resize', this.onScroll, { passive: true });

    this.update();
    this.hidden = false;
  }

  disconnectedCallback() {
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
    cancelAnimationFrame(this.frame);
  }

  /** The current chapter is the last one whose timestamp line has fully entered the viewport. */
  update() {
    const line = window.innerHeight;
    // Step aside when the clock's corner would sit over the footer's copyright row or a chapter heading.
    const footer = document.querySelector('.site-footer');
    const footerBottom = footer ? footer.getBoundingClientRect().bottom : Infinity;
    this.toggleAttribute('data-off', footerBottom < line + 120 || this.overlapsHeading());
    let index = 0;
    this.markers.forEach((marker, i) => {
      if (marker.getBoundingClientRect().bottom <= line) index = i;
    });
    this.show(index);
  }

  /** True when any chapter heading overlaps the clock's box (with a little breathing room). */
  overlapsHeading() {
    this.headings ??= [...document.querySelectorAll('.chapter :is(h1, h2)')];
    const box = this.getBoundingClientRect();
    if (!box.width) return false;
    const pad = 16;
    return this.headings.some((heading) => {
      const r = heading.getBoundingClientRect();
      return r.left < box.right + pad && r.right > box.left - pad && r.top < box.bottom + pad && r.bottom > box.top - pad;
    });
  }

  show(index) {
    if (index === this.current) return;
    const first = this.current === undefined;
    this.current = index;

    this.timeEl.textContent = this.chapters[index].dataset.chapterTime;
    this.style.setProperty('--day-progress', String((index + 1) / this.chapters.length));

    // Swap the time immediately, then let it settle in; nothing waits on the animation.
    if (!first) {
      this.removeAttribute('data-changed');
      void this.offsetWidth;
      this.setAttribute('data-changed', '');
    }
  }

  retargetNextLinks() {
    this.chapters.forEach((chapter, i) => {
      const next = this.chapters[i + 1];
      const link = chapter.querySelector('[data-chapter-next]');
      if (link && next?.id) link.setAttribute('href', `#${next.id}`);
    });
  }
}

if (!customElements.get('day-clock')) {
  customElements.define('day-clock', DayClock);
}
