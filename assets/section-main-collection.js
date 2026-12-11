/**
 * <s-filter-layout data-sidebar data-panel-id="…" [data-default-open]>
 *
 * Desktop (64rem and up): the Filter button opens the filter panel in place, as a left column that slides in and
 * moves the products right, instead of as a modal drawer. The panel stays open while shoppers filter, and the choice
 * is remembered for the session, so paging through the collection keeps it.
 * Mobile: nothing changes; the same button opens the panel as a drawer.
 */
const DESKTOP = '(min-width: 64rem)';
const STORAGE_KEY = 'theme:filter-sidebar';

class SFilterLayout extends HTMLElement {
  #ac = null;
  #media = null;
  #panel = null;

  connectedCallback() {
    if (!this.hasAttribute('data-sidebar')) return;
    this.#panel = document.getElementById(this.dataset.panelId ?? '');
    if (!(this.#panel instanceof HTMLDialogElement)) return;

    this.#ac = new AbortController();
    const signal = this.#ac.signal;
    this.#media = window.matchMedia(DESKTOP);

    // CommandEvent doesn't bubble, so catch it on the way down to the panel.
    this.addEventListener('command', (event) => {
      if (event.target !== this.#panel || event.command !== 'show-modal') return;
      if (this.#media.matches) {
        event.preventDefault();
        this.#setOpen(!this.#panel.open);
      } else if (this.#isSidebar()) {
        // A panel left open as a sidebar can't become a modal while open, so reopen it as the drawer.
        event.preventDefault();
        this.#panel.close();
        this.#panel.showModal();
      }
    }, { capture: true, signal });

    this.#panel.addEventListener('close', () => this.#sync(false), { signal });

    // A sidebar isn't a modal, so Escape needs wiring.
    this.#panel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && this.#isSidebar()) {
        event.preventDefault();
        this.#setOpen(false);
        this.#triggers()[0]?.focus();
      }
    }, { signal });

    // Switching between mobile and desktop closes whichever form is open, so it never shows in the wrong one.
    this.#media.addEventListener('change', () => {
      if (this.#panel.open) this.#panel.close();
      if (this.#media.matches && this.#remembered()) this.#openInstantly();
    }, { signal });

    // "Starts open" is rendered open by the server. Match it to the shopper's last choice and screen size.
    const wanted = this.#media.matches && this.#remembered();
    if (this.#panel.open && !wanted) {
      this.setAttribute('data-instant', '');
      this.#panel.close();
      requestAnimationFrame(() => requestAnimationFrame(() => this.removeAttribute('data-instant')));
    } else if (!this.#panel.open && wanted) {
      this.#openInstantly();
    } else {
      this.#sync(this.#panel.open);
      requestAnimationFrame(() => requestAnimationFrame(() => this.removeAttribute('data-instant')));
    }
  }

  disconnectedCallback() {
    this.#ac?.abort();
  }

  #remembered() {
    let stored = null;
    try {
      stored = sessionStorage.getItem(STORAGE_KEY);
    } catch {
      stored = null;
    }
    return stored ? stored === 'open' : this.hasAttribute('data-default-open');
  }

  #remember(open) {
    try {
      sessionStorage.setItem(STORAGE_KEY, open ? 'open' : 'closed');
    } catch {
      // Storage can be blocked; the sidebar still works without it.
    }
  }

  // Restoring the sidebar on page load shouldn't replay the slide.
  #openInstantly() {
    this.setAttribute('data-instant', '');
    this.#setOpen(true, { remember: false, focus: false });
    requestAnimationFrame(() => requestAnimationFrame(() => this.removeAttribute('data-instant')));
  }

  #isSidebar() {
    return this.#panel.open && !this.#panel.matches(':modal');
  }

  #triggers() {
    return [...document.querySelectorAll(`[data-filter-toggle][commandfor="${CSS.escape(this.#panel.id)}"]`)];
  }

  #setOpen(open, { remember = true, focus = true } = {}) {
    if (open && !this.#panel.open) {
      this.#panel.show();
      // show() focuses the close button. A toggle keeps focus on the Filter button; a restore on load moves none.
      const trigger = this.#triggers()[0];
      if (focus && trigger) trigger.focus({ preventScroll: true });
      else if (!focus && this.#panel.contains(document.activeElement)) document.activeElement.blur();
    }
    if (!open && this.#panel.open) this.#panel.close();
    this.#sync(open);
    if (remember) this.#remember(open);
  }

  #sync(open) {
    const sidebar = open && this.#isSidebar();
    this.toggleAttribute('data-open', sidebar);
    for (const trigger of this.#triggers()) trigger.setAttribute('aria-expanded', String(sidebar));
    if (!open && this.#media?.matches && this.hasAttribute('data-was-open')) this.#remember(false);
    this.toggleAttribute('data-was-open', sidebar);
  }
}

if (!customElements.get('s-filter-layout')) customElements.define('s-filter-layout', SFilterLayout);
