class SQuickAddModal extends HTMLElement {
  #ac;
  #fetchController;
  #dialog;
  #content;
  #status;
  #triggerElement;
  #productUrl = '';
  // Product HTML by URL. Hovering or focusing a quick view button warms this, so most opens skip the network wait.
  #cache = new Map();

  connectedCallback() {
    this.#dialog = this.querySelector('dialog');
    this.#content = this.querySelector('[data-quick-add-content]');
    this.#status = this.querySelector('[data-quick-add-status]');

    if (!this.#dialog || !this.#content) return;

    this.#ac = new AbortController();
    const opts = { signal: this.#ac.signal };

    // The triggers live on product cards outside this host, so prefetch listens at the document for buttons aimed at it.
    const prefetchFrom = (event) => {
      const trigger = event.target instanceof Element ? event.target.closest('[command="--open-product"][data-product-url]') : null;
      if (trigger && trigger.getAttribute('commandfor') === this.id) this.#prefetch(trigger.dataset.productUrl);
    };
    document.addEventListener('pointerover', prefetchFrom, { ...opts, passive: true });
    document.addEventListener('focusin', prefetchFrom, opts);

    this.addEventListener('command', (event) => {
      if (event.command === '--open-product') this.#openProduct(event.source);
    }, opts);

    this.addEventListener('change', (event) => {
      this.#handleVariantChange(event);
    }, opts);

    this.addEventListener('submit', () => {
      if (this.#dialog?.open) this.#closeAnimated();
    }, opts);

    this.#dialog.addEventListener('close', () => {
      // Closed some other way mid-animation (such as a browser without cancelable commands): clear it so the next open shows.
      if (this.#closing && !this.#selfClosing) this.#resetClose();
      this.#fetchController?.abort();
      this.removeAttribute('aria-busy');
      this.#restoreFocus();
    }, opts);

    this.#dialog.addEventListener('click', (event) => {
      if (event.target === this.#dialog) this.#closeAnimated();
    }, opts);

    // The close button (command="close") and Escape would close instantly; route both through the reverse line animation.
    this.#dialog.addEventListener('command', (event) => {
      if (event.command !== 'close') return;
      event.preventDefault();
      this.#closeAnimated();
    }, opts);
    this.#dialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.#closeAnimated();
    }, opts);
  }

  #closing = false;
  #selfClosing = false;
  #closeToken = 0;
  #closeAnimations = [];

  // Cancels any in-flight close animation and clears its state.
  #resetClose() {
    this.#closeToken += 1;
    for (const animation of this.#closeAnimations) animation.cancel();
    this.#closeAnimations = [];
    this.#dialog?.removeAttribute('data-instant-close');
    this.#closing = false;
  }

  // Mirrors the opening: the details fade, the window folds back into the center line, then the line shrinks to a point.
  async #closeAnimated() {
    const dialog = this.#dialog;
    if (!dialog?.open || this.#closing) return;
    if (this.#reducedMotion() || !dialog.classList.contains('qa-line-reveal')) {
      dialog.close();
      return;
    }

    this.#closing = true;
    const token = ++this.#closeToken;
    const styles = getComputedStyle(document.documentElement);
    const accent = styles.getPropertyValue('--color-accent').trim() || '#CFD58A';
    const surface = getComputedStyle(dialog).backgroundColor;
    const line = 'inset(calc(50% - 1px) 0 calc(50% - 1px) 0)';
    const point = 'inset(calc(50% - 1px) 50% calc(50% - 1px) 50%)';
    const duration = 1100;

    let animations;
    try {
    animations = [
      dialog.animate(
        [
          { clipPath: 'inset(0 0 0 0)', backgroundColor: surface, offset: 0, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' },
          { clipPath: 'inset(0 0 0 0)', backgroundColor: surface, offset: 0.12, easing: 'cubic-bezier(0.7, 0, 0.84, 0)' },
          { clipPath: line, backgroundColor: accent, offset: 0.52, easing: 'linear' },
          { clipPath: line, backgroundColor: accent, offset: 0.6, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' },
          { clipPath: point, backgroundColor: accent, offset: 1 },
        ],
        { duration, fill: 'forwards' },
      ),
      dialog.animate(
        [{ opacity: 1 }, { opacity: 1, offset: 0.4 }, { opacity: 0 }],
        { duration, pseudoElement: '::backdrop', fill: 'forwards' },
      ),
      ...[...dialog.children].map((child) =>
        child.animate(
          [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(10px)', offset: 0.3 }, { opacity: 0, transform: 'translateY(10px)' }],
          { duration, easing: 'cubic-bezier(0.7, 0, 0.84, 0)', fill: 'forwards' },
        ),
      ),
    ];
    } catch {
      // An engine that can't run this animation (for example on ::backdrop) just closes normally.
      this.#resetClose();
      dialog.close();
      return;
    }

    this.#closeAnimations = animations;

    try {
      await animations[0].finished;
    } catch {
      // Cancelled, for example by a new open.
    }

    // A newer open (or a native close) took over while this was animating: leave the dialog alone.
    if (token !== this.#closeToken || !dialog.open) return;

    // Skip the CSS close transition: the animation already finished the exit.
    dialog.setAttribute('data-instant-close', '');
    this.#selfClosing = true;
    dialog.close();
    this.#selfClosing = false;
    requestAnimationFrame(() => {
      if (token === this.#closeToken) this.#resetClose();
    });
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#fetchController?.abort();
  }

  async #openProduct(source) {
    if (!(source instanceof HTMLElement)) return;

    const productUrl = source.dataset.productUrl;
    if (!productUrl) return;

    this.#triggerElement = source;
    this.#productUrl = productUrl;
    this.#setLoading();
    this.#showDialog();

    await this.#loadProduct(productUrl);
  }

  async #handleVariantChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const picker = target.closest('[data-quick-add-variant-picker]');
    if (!picker || !this.contains(picker)) return;

    const variantId = target.dataset.variantId || target.selectedOptions?.[0]?.dataset?.variantId;
    if (!variantId || !this.#productUrl) return;

    this.#syncVariantInput(variantId);

    const url = new URL(this.#productUrl, window.location.origin);
    url.searchParams.set('variant', variantId);

    await this.#loadProduct(url.toString(), { focusVariantId: variantId, keepContent: true });
  }

  async #loadProduct(productUrl, { focusVariantId = null, keepContent = false } = {}) {
    this.#fetchController?.abort();
    this.#fetchController = new AbortController();
    const { signal } = this.#fetchController;

    this.setAttribute('aria-busy', 'true');
    if (!keepContent) this.#setLoading();

    try {
      const responseText = await this.#fetchText(productUrl, signal);
      signal.throwIfAborted();

      const html = new DOMParser().parseFromString(responseText, 'text/html');
      const quickAddSource = html.querySelector('[data-quick-add-source]');
      if (!quickAddSource) throw new Error('Quick add source was not found in product response.');

      const content = document.importNode(this.#prepareProductContent(quickAddSource), true);
      // Hold the swap (briefly) until the product photo is decoded, so it never pops in after the layout.
      await this.#preloadImage(content);
      signal.throwIfAborted();

      await this.#swapContent(content);
      this.#initializePaymentButtons();
      this.#announce('');
      this.removeAttribute('aria-busy');

      if (focusVariantId) this.#focusVariant(focusVariantId);
    } catch (error) {
      if (error.name === 'AbortError') return;

      console.error('[s-quick-add-modal] Product fetch failed:', error);
      this.removeAttribute('aria-busy');
      this.#setError();
    } finally {
      if (this.#fetchController?.signal === signal) this.#fetchController = null;
    }
  }

  #prefetch(url) {
    if (!url || this.#cache.has(url)) return;
    const request = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error(`Prefetch failed: ${response.status}`);
        return response.text();
      })
      .catch((error) => {
        this.#cache.delete(url);
        throw error;
      });
    request.catch(() => {});
    this.#cache.set(url, request);
  }

  async #fetchText(url, signal) {
    const cached = this.#cache.get(url);
    if (cached) {
      try {
        return await cached;
      } catch {
        // Fall through to a fresh request.
      }
    }
    const response = await fetch(url, { signal });
    if (!response.ok) throw new Error(`Failed to load quick add product: ${response.status}`);
    const text = await response.text();
    // Variant refetches change price and stock, so only the plain product view is reused.
    if (!url.includes('variant=')) this.#cache.set(url, Promise.resolve(text));
    return text;
  }

  async #preloadImage(content) {
    const image = content.querySelector('img');
    if (!(image instanceof HTMLImageElement)) return;
    image.loading = 'eager';
    image.decoding = 'async';
    const timeout = new Promise((resolve) => setTimeout(resolve, 900));
    const ready = image.decode ? image.decode().catch(() => {}) : Promise.resolve();
    await Promise.race([ready, timeout]);
  }

  #reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.dataset.motion === 'off';
  }

  // Swaps the modal body while the dialog smoothly resizes between the old and new heights and the new content fades up.
  async #swapContent(node) {
    const dialog = this.#dialog;
    if (!dialog?.open || this.#reducedMotion()) {
      this.#content.replaceChildren(node);
      return;
    }

    const from = dialog.getBoundingClientRect().height;
    this.#content.replaceChildren(node);
    const to = dialog.getBoundingClientRect().height;

    if (Math.abs(to - from) > 2) {
      dialog.animate(
        [{ height: `${from}px`, overflow: 'hidden' }, { height: `${to}px`, overflow: 'hidden' }],
        { duration: 380, easing: 'cubic-bezier(0.32, 0.72, 0, 1)' },
      );
    }
    node.animate(
      [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }],
      { duration: 320, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', delay: 60, fill: 'backwards' },
    );
  }

  // A placeholder in the same shape as the product view (photo + details), so the dialog opens at its final size.
  #skeletonNode() {
    const node = document.createElement('div');
    node.setAttribute('aria-hidden', 'true');
    node.className = 'grid gap-6 sm:grid-cols-2 sm:gap-8 motion-safe:animate-pulse';
    node.innerHTML = `
      <div class="aspect-[4/5] rounded-lg bg-surface-secondary"></div>
      <div class="flex flex-col gap-5">
        <div class="flex flex-col gap-3">
          <div class="h-8 w-4/5 rounded bg-surface-secondary"></div>
          <div class="h-8 w-1/2 rounded bg-surface-secondary"></div>
          <div class="h-5 w-24 rounded bg-surface-secondary"></div>
        </div>
        <div class="flex flex-col gap-2">
          <div class="h-3 w-full rounded bg-surface-secondary"></div>
          <div class="h-3 w-11/12 rounded bg-surface-secondary"></div>
          <div class="h-3 w-3/4 rounded bg-surface-secondary"></div>
        </div>
        <div class="h-12 w-full rounded-lg bg-surface-secondary"></div>
        <div class="h-13 w-full rounded-button bg-surface-secondary"></div>
      </div>`;
    return node;
  }

  #prepareProductContent(source) {
    const content = source.cloneNode(true);

    content.className = 'flex flex-col gap-6';
    content.removeAttribute('data-quick-add-source');

    for (const script of content.querySelectorAll('script')) script.remove();
    content.querySelector('#inventory-status')?.remove();

    for (const picker of content.querySelectorAll('s-variant-picker')) {
      const replacement = document.createElement('div');
      for (const attribute of picker.attributes) {
        if (attribute.name === 'class') continue;
        replacement.setAttribute(attribute.name, attribute.value);
      }
      replacement.className = picker.className;
      replacement.setAttribute('data-quick-add-variant-picker', '');
      while (picker.firstChild) replacement.appendChild(picker.firstChild);
      picker.replaceWith(replacement);
    }

    return content;
  }

  #initializePaymentButtons() {
    if (!this.#content?.querySelector('.shopify-payment-button, [data-shopify-payment-button], shopify-accelerated-checkout')) return;

    window.Shopify?.PaymentButton?.init?.();
  }

  #showDialog() {
    // Opening always wins over a close still in flight: drop its animation so the dialog isn't left invisible or shut.
    this.#resetClose();
    if (!this.#dialog) return;
    if (!this.#dialog.open) this.#dialog.showModal();
  }

  #setLoading() {
    const loadingText = this.dataset.loadingText || '';
    this.#announce(loadingText);
    this.#content?.replaceChildren(this.#skeletonNode());
  }

  #setError() {
    const errorMessage = this.dataset.errorMessage || '';
    this.#announce(errorMessage);
    this.#content?.replaceChildren(this.#messageNode(errorMessage));
  }

  #messageNode(message) {
    const node = document.createElement('p');
    node.className = 'py-12 text-center text-sm text-on-surface-secondary';
    node.textContent = message;
    return node;
  }

  #announce(message) {
    if (this.#status) this.#status.textContent = message;
  }

  #syncVariantInput(variantId) {
    const form = this.#content?.querySelector('form');
    const input = form?.querySelector('input[name="id"]');
    if (input instanceof HTMLInputElement) input.value = variantId;
  }

  #focusVariant(variantId) {
    requestAnimationFrame(() => {
      for (const input of this.#content?.querySelectorAll('[data-variant-id]') || []) {
        if (input instanceof HTMLElement && input.dataset.variantId === variantId) {
          input.focus();
          return;
        }
      }
    });
  }

  #restoreFocus() {
    if (this.#triggerElement && typeof this.#triggerElement.focus === 'function') {
      this.#triggerElement.focus();
      this.#triggerElement = null;
    }
  }
}

if (!customElements.get('s-quick-add-modal')) {
  customElements.define('s-quick-add-modal', SQuickAddModal);
}
