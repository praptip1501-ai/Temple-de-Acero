/**
 * <s-sort-dropdown> — Custom sort menu for collection and search toolbars.
 *
 * Wraps a trigger button and a panel of `sort_by` radio inputs that live inside the
 * page's <s-live-form>, so choosing an option still re-renders results through the
 * live form. This element only handles opening, closing, and the trigger label.
 *
 * Required child markup:
 *   [data-sort-trigger]  — Button with commandfor pointing at this element and command="--toggle".
 *   [data-sort-panel]    — The options panel, rendered with `hidden`.
 *   [data-sort-current]  — Text node in the trigger showing the selected option's name.
 *   input[type=radio]    — One per option, with data-label holding the option name.
 */
class SortDropdown extends HTMLElement {
  #ac;
  #outsideAc;
  #closingAnimation;
  #pointerSelecting = false;

  connectedCallback() {
    this.#ac = new AbortController();
    const opts = { signal: this.#ac.signal };

    this.addEventListener('command', (event) => {
      if (event.command === '--toggle') this.#toggle();
    }, opts);

    this.addEventListener('keydown', (event) => {
      if (this.#isHidden) return;
      if (event.key === 'Escape') {
        event.stopPropagation();
        void this.#hide();
        this.#button?.focus();
      } else if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
        event.preventDefault();
        void this.#hide();
        this.#button?.focus();
      }
    }, opts);

    this.addEventListener('pointerdown', (event) => {
      if (event.target instanceof Element && event.target.closest('[data-sort-panel]')) {
        this.#pointerSelecting = true;
      }
    }, opts);

    this.addEventListener('change', (event) => {
      const input = event.target;
      if (!(input instanceof HTMLInputElement) || input.type !== 'radio') return;
      const current = this.querySelector('[data-sort-current]');
      if (current && input.dataset.label) current.textContent = input.dataset.label;
      if (this.#pointerSelecting) {
        this.#pointerSelecting = false;
        void this.#hide();
        this.#button?.focus({ preventScroll: true });
      }
    }, opts);
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#removeOutsideListeners();
    this.#closingAnimation?.cancel();
  }

  get #button() {
    return this.querySelector('[data-sort-trigger]');
  }

  get #panel() {
    return this.querySelector('[data-sort-panel]');
  }

  get #isHidden() {
    return this.#panel?.hasAttribute('hidden') ?? true;
  }

  #toggle() {
    if (this.#isHidden) {
      this.#show();
    } else {
      void this.#hide();
    }
  }

  #show() {
    const panel = this.#panel;
    const button = this.#button;
    if (!panel || !button || !this.#isHidden) return;

    this.#closingAnimation?.cancel();
    this.#closingAnimation = null;
    panel.removeAttribute('hidden');
    button.setAttribute('aria-expanded', 'true');
    this.#addOutsideListeners();

    if (this.#prefersReducedMotion() || typeof panel.animate !== 'function') return;

    try {
      panel.animate(
        [
          { opacity: 0, transform: 'translateY(-10px) scale(0.97)' },
          { opacity: 1, transform: 'translateY(0) scale(1)' },
        ],
        { duration: 420, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      );
      const items = panel.querySelectorAll('legend, label');
      items.forEach((item, index) => {
        item.animate(
          [
            { opacity: 0, transform: 'translateY(-4px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 320, delay: 40 + index * 22, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'backwards' }
        );
      });
    } catch {
      // Keep the panel open if the browser rejects the easing value.
    }
  }

  async #hide() {
    const panel = this.#panel;
    const button = this.#button;
    if (!panel || !button || this.#isHidden) return;

    this.#removeOutsideListeners();
    button.setAttribute('aria-expanded', 'false');

    if (this.#prefersReducedMotion() || typeof panel.animate !== 'function') {
      panel.setAttribute('hidden', '');
      return;
    }

    this.#closingAnimation?.cancel();
    let animation;

    try {
      animation = panel.animate(
        [
          { opacity: 1, transform: 'translateY(0) scale(1)' },
          { opacity: 0, transform: 'translateY(-8px) scale(0.97)' },
        ],
        { duration: 280, easing: 'cubic-bezier(0.4, 0, 0.2, 1)' }
      );
    } catch {
      panel.setAttribute('hidden', '');
      return;
    }

    this.#closingAnimation = animation;

    try {
      await animation.finished;
    } catch {
      return;
    }

    if (this.#closingAnimation !== animation) return;
    this.#closingAnimation = null;
    panel.setAttribute('hidden', '');
  }

  #addOutsideListeners() {
    this.#removeOutsideListeners();
    this.#outsideAc = new AbortController();
    const opts = { capture: true, signal: this.#outsideAc.signal };
    document.addEventListener('pointerdown', this.#onOutsideInteraction, opts);
    document.addEventListener('focusin', this.#onOutsideInteraction, opts);
  }

  #onOutsideInteraction = (event) => {
    if (event.target instanceof Node && this.contains(event.target)) return;
    void this.#hide();
  };

  #removeOutsideListeners() {
    this.#outsideAc?.abort();
    this.#outsideAc = null;
  }

  #prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  }

  #uiEasing() {
    return getComputedStyle(this).getPropertyValue('--ease-ui').trim() || 'cubic-bezier(0.16, 1, 0.3, 1)';
  }
}

customElements.define('s-sort-dropdown', SortDropdown);
