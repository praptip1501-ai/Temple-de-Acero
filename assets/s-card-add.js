import { getCartErrorMessage } from '@theme/cart-feedback';

/**
 * <s-card-add> — One-tap add to cart for a product card (adds the first available variant).
 *
 * Product cards sit inside the collection filter form, so they can't hold a product <form>.
 * This element posts its variant to the store's cart endpoint (data-cart-add-url from Liquid
 * routes), refreshes every mounted <s-cart>, then opens the cart drawer.
 *
 * Attributes:
 *   data-variant-id   — Variant to add (numeric id). Required.
 *   data-product-id   — Product id for the cart event detail.
 *   data-variant-ids  — Optional comma-separated variant IDs to add together (stacks).
 *   data-cart-add-url — {{ routes.cart_add_url }}. Required.
 *   data-product-url  — Product page link.
 *   data-error-message — Fallback error text.
 *
 * Required child markup:
 *   button[data-card-add-button] — The trigger.
 *   [data-card-add-status]       — Live region for errors.
 */
class CardAdd extends HTMLElement {
  #ac;
  #requestAc;

  connectedCallback() {
    this.#ac = new AbortController();
    this.addEventListener('click', (event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-card-add-button]') : null;
      if (!button || !this.contains(button)) return;
      event.preventDefault();
      void this.#add(button);
    }, { signal: this.#ac.signal });
  }

  disconnectedCallback() {
    this.#ac?.abort();
    this.#requestAc?.abort();
  }

  async #add(button) {
    if (this.getAttribute('aria-busy') === 'true') return;

    // data-variant-ids (comma-separated) adds a whole bundle, such as a stack, in one request.
    const variantIds = (this.dataset.variantIds || this.dataset.variantId || '')
      .split(',')
      .map((id) => id.trim())
      .filter(Boolean);
    const variantId = variantIds[0];
    const cartAddUrl = this.dataset.cartAddUrl;
    if (!variantIds.length || !cartAddUrl) return;

    this.#requestAc?.abort();
    this.#requestAc = new AbortController();
    const { signal } = this.#requestAc;
    this.#setBusy(true, button);
    this.#showError('');

    try {
      if (window.Shopify?.actions?.updateCart) {
        const result = await window.Shopify.actions.updateCart(
          { lines: variantIds.map((id) => ({ merchandiseId: String(id), quantity: 1 })) },
          { event: { context: 'card', detail: { productId: this.dataset.productId } }, signal },
        );
        if (signal.aborted) return;

        const errorMessage = result?.userErrors?.[0]?.message;
        if (errorMessage) {
          this.#showError(errorMessage);
          return;
        }
      } else {
        // Fallback when standard actions are unavailable: add via storefront endpoint and refresh manually.
        const response = await fetch(`${cartAddUrl}.js`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({ items: variantIds.map((id) => ({ id: Number(id), quantity: 1 })) }),
          signal,
        });
        const data = await response.json().catch(() => ({}));
        if (signal.aborted) return;

        if (!response.ok) {
          this.#showError(data?.description || data?.message || this.dataset.errorMessage || '');
          return;
        }

        await this.#refreshCart(signal);
        if (signal.aborted) return;
      }

      document.dispatchEvent(new CustomEvent('s-card-add:added', { detail: { variantId, variantIds, productId: this.dataset.productId } }));
      void this.#flyToCart(button);
      await this.#openCart();
    } catch (error) {
      if (signal.aborted) return;
      this.#showError(getCartErrorMessage(error) || this.dataset.errorMessage || '');
    } finally {
      if (!signal.aborted) this.#setBusy(false, button);
    }
  }

  async #refreshCart(signal) {
    try {
      await customElements.whenDefined('s-cart');
      await customElements.get('s-cart')?.refreshMountedCarts?.({ signal });
    } catch (error) {
      if (signal.aborted) throw error;
      // The item is in the cart; a stale drawer is fixed by the next page load.
    }
  }

  // Finds the product photo of the card this button sits on (the nearest ancestor holding an image outside the button).
  #findCardImage() {
    let node = this.parentElement;
    for (let depth = 0; node && depth < 6; depth += 1, node = node.parentElement) {
      const image = [...node.querySelectorAll('img')].find((img) => !this.contains(img) && img.currentSrc);
      if (image) return image;
    }
    return null;
  }

  async #flyToCart(button) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (document.documentElement.dataset.motion === 'off') return;
    // The cart drawer's own upsell tiles are already beside the cart, so they skip the flight.
    if (this.closest('dialog')) return;

    const target = document.getElementById('header-cart-trigger');
    if (!target) return;

    const from = button.getBoundingClientRect();
    const to = target.getBoundingClientRect();
    if (!from.width || !to.width) return;

    const size = 72;
    const startX = from.left + from.width / 2 - size / 2;
    const startY = from.top + from.height / 2 - size / 2;
    // When the header has scrolled away, aim for the top corner where the cart lives.
    const endX = Math.min(Math.max(to.left + to.width / 2, size / 2), window.innerWidth - size / 2) - size / 2;
    const endY = Math.max(to.top + to.height / 2, 24) - size / 2;

    const flyer = document.createElement('div');
    flyer.setAttribute('aria-hidden', 'true');
    // Physical left/top on purpose: the flight path is in viewport pixels, which are the same in RTL.
    flyer.className = 'fixed top-0 left-0 z-[2147483000] pointer-events-none rounded-full overflow-hidden bg-surface-secondary border-2 border-accent';
    Object.assign(flyer.style, {
      width: `${size}px`,
      height: `${size}px`,
      boxShadow: '0 18px 40px -12px rgb(0 0 0 / 0.55)',
      willChange: 'transform, opacity',
    });

    const image = this.#findCardImage();
    if (image) {
      const clone = document.createElement('img');
      clone.src = image.currentSrc || image.src;
      clone.alt = '';
      clone.className = 'size-full object-cover';
      flyer.append(clone);
    }
    document.body.append(flyer);

    // Sample a curved path: the product rises up and over before dropping into the cart.
    const controlX = startX + (endX - startX) * 0.35;
    const controlY = Math.min(startY, endY) - Math.min(180, window.innerHeight * 0.2);
    const steps = 16;
    const keyframes = [];
    for (let i = 0; i <= steps; i += 1) {
      const t = i / steps;
      const x = (1 - t) ** 2 * startX + 2 * (1 - t) * t * controlX + t ** 2 * endX;
      const y = (1 - t) ** 2 * startY + 2 * (1 - t) * t * controlY + t ** 2 * endY;
      const scale = i === 0 ? 0.4 : t < 0.15 ? 1.1 : 1.1 - 0.85 * ((t - 0.15) / 0.85);
      const rotate = t * 18;
      keyframes.push({
        transform: `translate(${x}px, ${y}px) scale(${scale}) rotate(${rotate}deg)`,
        opacity: t > 0.9 ? 1 - (t - 0.9) * 8 : 1,
        offset: t,
      });
    }

    try {
      await flyer.animate(keyframes, { duration: 850, easing: 'cubic-bezier(0.45, 0, 0.2, 1)', fill: 'forwards' }).finished;
    } catch {
      // An interrupted flight just ends early.
    } finally {
      flyer.remove();
    }

    // The cart-count partial may have been swapped mid-flight, so bump the current trigger.
    const landed = document.getElementById('header-cart-trigger');
    landed?.animate(
      [
        { transform: 'scale(1)' },
        { transform: 'scale(1.3)', offset: 0.35 },
        { transform: 'scale(0.92)', offset: 0.7 },
        { transform: 'scale(1)' },
      ],
      { duration: 420, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' },
    );
    await new Promise((resolve) => setTimeout(resolve, 180));
  }

  async #openCart() {
    if (window.Shopify?.actions?.openCart) {
      await window.Shopify.actions.openCart();
      return;
    }
    const dialog = document.getElementById('cart-drawer');
    if (dialog instanceof HTMLDialogElement && !dialog.open) dialog.showModal();
  }

  #setBusy(busy, button) {
    if (busy) {
      this.setAttribute('aria-busy', 'true');
      button.setAttribute('aria-disabled', 'true');
      button.classList.add('opacity-60', 'cursor-wait');
    } else {
      this.removeAttribute('aria-busy');
      button.removeAttribute('aria-disabled');
      button.classList.remove('opacity-60', 'cursor-wait');
    }
  }

  #showError(message) {
    const status = this.querySelector('[data-card-add-status]');
    if (!status) return;
    status.textContent = message || '';
    status.hidden = !message;
  }
}

if (!customElements.get('s-card-add')) {
  customElements.define('s-card-add', CardAdd);
}
