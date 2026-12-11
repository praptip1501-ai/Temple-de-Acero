/**
 * <main-product>: product page behaviour for sections/main-product.liquid.
 *
 * - Variant change: each option value input carries the variant id it leads to (data-variant-id from blocks/variant-picker).
 *   We re-render this section with the Section Rendering API (?variant=&section_id=) and swap every [data-pdp-swap] region,
 *   update every input[name="id"] (main form + Shop Pay Installments form), move the variant's media to the lead plate,
 *   and keep ?variant= in the URL. A missing combination shows "Unavailable" without a request.
 * - Quantity steppers, gift card recipient toggle, pickup and zoom dialogs, sticky add to cart bar, mobile media counter,
 *   and 3D model / AR setup.
 * Without JavaScript the native form still submits the server-selected variant.
 */
class MainProduct extends HTMLElement {
  #ac = new AbortController();
  #fetchController = null;

  connectedCallback() {
    const opts = { signal: this.#ac.signal };
    this.sectionId = this.dataset.sectionId;
    this.productUrl = this.dataset.productUrl;

    this.addEventListener('change', (event) => this.#onChange(event), opts);
    this.addEventListener('click', (event) => this.#onClick(event), opts);

    this.#initGift();
    this.#initSticky();
    this.#initCounter();
    this.#initReels();
    this.#initStickyColumns();
    this.#initModels();
  }

  disconnectedCallback() {
    this.#ac.abort();
    this.#fetchController?.abort();
    this.stickyObserver?.disconnect();
    this.counterObserver?.disconnect();
    this.columnObserver?.disconnect();
  }

  /* ---------- Variant selection ---------- */

  #onChange(event) {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    if (target.matches('[data-gift-toggle]')) {
      this.#toggleGift(target.checked);
      return;
    }

    // Purchase option (one-time or a subscription plan): re-render for the same variant so price regions show the plan price.
    if (target.matches('input[name="selling_plan"]')) {
      const currentVariant = this.querySelector('form input[name="id"]')?.value;
      this.focusKey = `selling_plan::${target.value}`;
      if (currentVariant) this.#selectVariant(currentVariant);
      return;
    }

    if (!target.closest('[data-pdp-picker]')) return;

    let variantId = '';
    if (target instanceof HTMLSelectElement) {
      variantId = target.selectedOptions[0]?.dataset.variantId || '';
    } else if (target instanceof HTMLInputElement) {
      variantId = target.dataset.variantId || '';
    }

    this.focusKey = target.name ? `${target.name}::${target.value}` : null;

    if (!variantId) {
      this.#setUnavailable();
      return;
    }
    this.#selectVariant(variantId);
  }

  async #selectVariant(variantId) {
    this.#fetchController?.abort();
    this.#fetchController = new AbortController();
    const { signal } = this.#fetchController;

    const url = new URL(this.productUrl, window.location.origin);
    url.searchParams.set('variant', variantId);
    url.searchParams.set('section_id', this.sectionId);
    // Keep the shopper's purchase option across variant changes; the server renders it checked and prices it.
    const sellingPlan = this.querySelector('input[name="selling_plan"]:checked')?.value || '';
    if (sellingPlan) url.searchParams.set('selling_plan', sellingPlan);

    this.setAttribute('aria-busy', 'true');
    try {
      const response = await fetch(url, { signal });
      if (!response.ok) throw new Error(`Section render failed: ${response.status}`);
      const html = await response.text();
      if (signal.aborted) return;

      const doc = new DOMParser().parseFromString(html, 'text/html');
      const fresh = doc.getElementById(`MainProduct-${this.sectionId}`);
      if (!fresh) throw new Error('Section markup missing');

      this.#swapRegions(fresh);
      this.#setVariantInputs(variantId);
      this.#leadMedia(fresh.dataset.currentMediaId);

      const pageUrl = new URL(window.location.href);
      pageUrl.searchParams.set('variant', variantId);
      if (sellingPlan) pageUrl.searchParams.set('selling_plan', sellingPlan);
      else pageUrl.searchParams.delete('selling_plan');
      history.replaceState(history.state, '', pageUrl);

      this.#announce(this.dataset.labelUpdated);
    } catch (error) {
      if (signal.aborted) return;
      console.error('[main-product]', error);
      this.#announce(this.dataset.labelError);
    } finally {
      if (!signal.aborted) this.removeAttribute('aria-busy');
    }
  }

  #swapRegions(fresh) {
    const currentQty = Number(this.querySelector('[data-pdp-qty] input[name="quantity"]')?.value);

    this.querySelectorAll('[data-pdp-swap]').forEach((region) => {
      const key = region.dataset.pdpSwap;
      const next = fresh.querySelector(`[data-pdp-swap="${key}"]`);
      if (next) region.replaceWith(next);
    });

    const nextQty = this.querySelector('[data-pdp-qty] input[name="quantity"]');
    if (nextQty && Number.isFinite(currentQty) && currentQty > 0) {
      const min = Number(nextQty.min) || 1;
      const max = nextQty.max ? Number(nextQty.max) : Infinity;
      const step = Number(nextQty.step) || 1;
      let clamped = Math.min(max, Math.max(min, currentQty));
      if (step > 1) clamped = min + Math.round((clamped - min) / step) * step;
      nextQty.value = String(Math.min(max, Math.max(min, clamped)));
    }

    // Return focus to the option the visitor just chose, since the picker region was replaced.
    if (this.focusKey) {
      const [name, value] = this.focusKey.split('::');
      const candidates = this.querySelectorAll('[data-pdp-picker] input[name], [data-pdp-picker] select[name], [data-pdp-plans] input[name]');
      const match = [...candidates].find((el) => el.name === name && (el instanceof HTMLSelectElement || el.value === value));
      match?.focus({ preventScroll: true });
      this.focusKey = null;
    }
  }

  #setVariantInputs(variantId) {
    this.querySelectorAll('form input[name="id"]').forEach((input) => {
      input.value = variantId;
      input.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  #setUnavailable() {
    this.querySelectorAll('.pdp-add').forEach((button) => {
      button.disabled = true;
      button.textContent = this.dataset.labelUnavailable;
    });
    this.#announce(this.dataset.labelUnavailable);
  }

  #leadMedia(mediaId) {
    if (!mediaId) return;
    // Slider layout: the order stays put and the slider moves to the variant's media.
    if (this.querySelector('[data-pdp-thumbs]')) {
      this.#goToMedia(mediaId);
      return;
    }
    const list = this.querySelector('[data-pdp-media]');
    const item = list?.querySelector(`[data-media-id="${mediaId}"]`);
    if (!list || !item || list.firstElementChild === item) return;
    // The lead plate renders larger than gallery tiles, so trade the image sizes hints to keep the new lead sharp.
    const previousImage = list.firstElementChild?.querySelector('img[sizes]');
    const nextImage = item.querySelector('img[sizes]');
    if (previousImage && nextImage) {
      const leadSizes = previousImage.sizes;
      previousImage.sizes = nextImage.sizes;
      nextImage.sizes = leadSizes;
      nextImage.loading = 'eager';
    }
    list.prepend(item);
    list.scrollTo({ left: 0, behavior: 'instant' });
    if (window.matchMedia('(min-width: 768px)').matches && list.getBoundingClientRect().top < 0) {
      list.scrollIntoView({ block: 'start', behavior: this.#motionOK() ? 'smooth' : 'instant' });
    }
  }

  /* ---------- Clicks: quantity, dialogs, zoom ---------- */

  #onClick(event) {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;

    const reelPlay = target.closest('[data-reel-play]');
    if (reelPlay) {
      this.#playReel(reelPlay);
      return;
    }
    const reelArrow = target.closest('[data-reel-prev], [data-reel-next]');
    if (reelArrow) {
      this.#stepReel(reelArrow);
      return;
    }

    const step = target.closest('[data-qty-step]');
    if (step) {
      const input = step.parentElement?.querySelector('input[name="quantity"]');
      if (input) {
        const delta = Number(step.dataset.qtyStep) * (Number(input.step) || 1);
        const min = Number(input.min) || 1;
        const max = input.max ? Number(input.max) : Infinity;
        input.value = String(Math.min(max, Math.max(min, (Number(input.value) || min) + delta)));
        input.dispatchEvent(new Event('change', { bubbles: true }));
      }
      return;
    }

    const zoomOpen = target.closest('[data-zoom-open]');
    if (zoomOpen) {
      const dialog = this.querySelector('[data-pdp-zoom]');
      if (dialog instanceof HTMLDialogElement) {
        dialog.showModal();
        dialog.querySelector(`[data-zoom-item="${zoomOpen.dataset.zoomOpen}"]`)?.scrollIntoView({ block: 'start', behavior: 'instant' });
      }
      return;
    }

    const dialogOpen = target.closest('[data-pdp-dialog-open]');
    if (dialogOpen) {
      const dialog = document.getElementById(dialogOpen.dataset.pdpDialogOpen);
      if (dialog instanceof HTMLDialogElement) dialog.showModal();
      return;
    }

    const dialogClose = target.closest('[data-pdp-dialog-close]');
    if (dialogClose) {
      dialogClose.closest('dialog')?.close();
      return;
    }

    // A click on the dialog backdrop closes it.
    if (target instanceof HTMLDialogElement && target.open) {
      const rect = target.getBoundingClientRect();
      const inside = event.clientX >= rect.left && event.clientX <= rect.right && event.clientY >= rect.top && event.clientY <= rect.bottom;
      if (!inside) target.close();
    }
  }

  /* ---------- Gift card recipient ---------- */

  #initGift() {
    const offset = this.querySelector('[data-gift-offset]');
    if (offset) offset.value = String(new Date().getTimezoneOffset());

    const sendOn = this.querySelector('[data-gift-send-on]');
    if (sendOn) {
      const today = new Date();
      const max = new Date();
      max.setDate(today.getDate() + 90);
      const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      sendOn.min = iso(today);
      sendOn.max = iso(max);
    }
  }

  #toggleGift(on) {
    const fields = this.querySelector('[data-gift-fields]');
    if (!fields) return;
    fields.hidden = !on;
    fields.querySelectorAll('input, textarea').forEach((field) => {
      field.disabled = !on;
    });
    if (on) fields.querySelector('input[type="email"]')?.focus();
  }

  /* ---------- Sticky add to cart ---------- */

  #initSticky() {
    const bar = this.querySelector('[data-pdp-sticky]');
    const anchor = this.querySelector('[data-pdp-main-add]');
    if (!bar || !anchor || !('IntersectionObserver' in window)) return;

    this.stickyObserver = new IntersectionObserver(([entry]) => {
      const passed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      bar.toggleAttribute('data-visible', passed);
      bar.inert = !passed;
    });
    this.stickyObserver.observe(anchor);
  }

  /* ---------- Two scrolling columns ---------- */

  // A column shorter than the screen pins near the top. A taller one pins by its bottom edge, so the page scrolls it
  // to its last item first and nothing is ever cut off.
  #initStickyColumns() {
    const columns = [...this.querySelectorAll('[data-pdp-sticky-col]')];
    if (columns.length === 0) return;
    const topGap = 88;
    const bottomGap = 32;
    const update = () => {
      const viewport = window.innerHeight;
      columns.forEach((column) => {
        const height = column.getBoundingClientRect().height;
        const top = height + topGap + bottomGap > viewport ? viewport - height - bottomGap : topGap;
        column.style.setProperty('--pdp-stick', `${Math.round(top)}px`);
      });
    };
    update();
    window.addEventListener('resize', update, { passive: true, signal: this.#ac.signal });
    if ('ResizeObserver' in window) {
      this.columnObserver = new ResizeObserver(update);
      columns.forEach((column) => this.columnObserver.observe(column));
    }
  }

  /* ---------- Video reel ---------- */

  #initReels() {
    this.querySelectorAll('[data-reel-track]').forEach((track) => {
      const update = () => this.#updateReelArrows(track);
      track.addEventListener('scroll', update, { passive: true, signal: this.#ac.signal });
      window.addEventListener('resize', update, { passive: true, signal: this.#ac.signal });
      update();
      this.#initReelDrag(track);
    });
  }

  // Mouse drag to scroll. Touch and trackpads already scroll natively, so only mouse pointers are handled.
  #initReelDrag(track) {
    const signal = this.#ac.signal;
    let startX = 0;
    let startScroll = 0;
    let pointerId = null;
    let dragged = false;

    track.addEventListener('pointerdown', (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      if (track.scrollWidth <= track.clientWidth + 1) return;
      pointerId = event.pointerId;
      startX = event.clientX;
      startScroll = track.scrollLeft;
      dragged = false;
    }, { signal });

    track.addEventListener('pointermove', (event) => {
      if (event.pointerId !== pointerId) return;
      const distance = event.clientX - startX;
      if (!dragged && Math.abs(distance) < 5) return;
      if (!dragged) {
        dragged = true;
        track.setPointerCapture(pointerId);
        track.classList.add('is-dragging');
      }
      event.preventDefault();
      track.scrollLeft = startScroll - distance;
    }, { signal });

    const end = (event) => {
      if (event.pointerId !== pointerId) return;
      pointerId = null;
      if (track.hasPointerCapture?.(event.pointerId)) track.releasePointerCapture(event.pointerId);
      if (!dragged) return;
      track.classList.remove('is-dragging');
      // Let snapping settle on the nearest video.
      const item = track.firstElementChild;
      if (item) {
        const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
        const step = item.getBoundingClientRect().width + gap;
        const target = Math.round(track.scrollLeft / step) * step;
        track.scrollTo({ left: target, behavior: this.#motionOK() ? 'smooth' : 'instant' });
      }
    };
    track.addEventListener('pointerup', end, { signal });
    track.addEventListener('pointercancel', end, { signal });

    // A drag shouldn't also press a play button.
    track.addEventListener('click', (event) => {
      if (!dragged) return;
      dragged = false;
      event.preventDefault();
      event.stopPropagation();
    }, { capture: true, signal });

    track.addEventListener('dragstart', (event) => event.preventDefault(), { signal });
  }

  #playReel(button) {
    const video = button.parentElement?.querySelector('video');
    if (!video) return;
    // One reel video at a time.
    this.querySelectorAll('[data-pdp-reel] video').forEach((other) => {
      if (other !== video) other.pause();
    });
    video.controls = true;
    button.hidden = true;
    video.play().catch(() => {
      button.hidden = false;
    });
    video.focus({ preventScroll: true });
  }

  #stepReel(arrow) {
    const track = this.querySelector(`#${arrow.getAttribute('aria-controls')}`);
    const item = track?.firstElementChild;
    if (!track || !item) return;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const rtl = getComputedStyle(track).direction === 'rtl';
    const direction = arrow.hasAttribute('data-reel-prev') ? -1 : 1;
    track.scrollBy({ left: (item.getBoundingClientRect().width + gap) * direction * (rtl ? -1 : 1), behavior: this.#motionOK() ? 'smooth' : 'instant' });
  }

  #updateReelArrows(track) {
    const reel = track.closest('[data-pdp-reel]');
    const max = track.scrollWidth - track.clientWidth;
    const position = Math.abs(track.scrollLeft);
    const prev = reel?.querySelector('[data-reel-prev]');
    const next = reel?.querySelector('[data-reel-next]');
    if (prev) prev.disabled = position <= 1;
    if (next) next.disabled = position >= max - 1;
    // No arrows when every video already fits.
    const nav = reel?.querySelector('[data-reel-nav]');
    if (nav) nav.hidden = max <= 1;
  }

  /* ---------- Mobile media counter ---------- */

  #initCounter() {
    const list = this.querySelector('[data-pdp-media]');
    const counter = this.querySelector('[data-pdp-counter]');
    const thumbs = this.querySelector('[data-pdp-thumbs]');
    if (!list || (!counter && !thumbs)) return;

    if (thumbs) {
      const opts = { signal: this.#ac.signal };
      thumbs.addEventListener('click', (event) => {
        const thumb = event.target instanceof Element ? event.target.closest('.pdp-thumb') : null;
        if (thumb) this.#goToMedia(thumb.dataset.mediaId);
      }, opts);
      this.querySelector('[data-pdp-prev]')?.addEventListener('click', () => this.#step(-1), opts);
      this.querySelector('[data-pdp-next]')?.addEventListener('click', () => this.#step(1), opts);
      list.addEventListener('keydown', (event) => {
        if (event.target !== list) return;
        const rtl = getComputedStyle(list).direction === 'rtl';
        if (event.key === 'ArrowRight') this.#step(rtl ? -1 : 1);
        if (event.key === 'ArrowLeft') this.#step(rtl ? 1 : -1);
      }, opts);
      this.#setActive(0);
    }

    if (!('IntersectionObserver' in window)) return;
    this.counterObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const index = [...list.children].indexOf(entry.target);
          if (counter) counter.textContent = String(index + 1);
          if (thumbs) this.#setActive(index);
        });
      },
      { root: list, threshold: 0.6 }
    );
    [...list.children].forEach((item) => this.counterObserver.observe(item));
  }

  #activeIndex = 0;

  #step(delta) {
    const list = this.querySelector('[data-pdp-media]');
    const item = list?.children[this.#activeIndex + delta];
    if (item) this.#goToMedia(item.dataset.mediaId);
  }

  #goToMedia(mediaId) {
    const list = this.querySelector('[data-pdp-media]');
    const item = list?.querySelector(`[data-media-id="${mediaId}"]`);
    if (!list || !item) return;
    const index = [...list.children].indexOf(item);
    // Scroll the slider only, never the page.
    list.scrollTo({ left: item.offsetLeft - list.firstElementChild.offsetLeft, behavior: this.#motionOK() ? 'smooth' : 'instant' });
    this.#setActive(index);
  }

  #setActive(index) {
    const list = this.querySelector('[data-pdp-media]');
    const thumbs = this.querySelector('[data-pdp-thumbs]');
    if (!list || !thumbs) return;
    this.#activeIndex = index;
    const activeId = list.children[index]?.dataset.mediaId;
    thumbs.querySelectorAll('.pdp-thumb').forEach((thumb) => {
      const active = thumb.dataset.mediaId === activeId;
      if (active) {
        thumb.setAttribute('aria-current', 'true');
        // Keep the active thumbnail in view inside its own strip.
        const strip = thumbs.getBoundingClientRect();
        const box = thumb.getBoundingClientRect();
        if (box.top < strip.top || box.bottom > strip.bottom) thumbs.scrollTop += box.top - strip.top;
        if (box.left < strip.left || box.right > strip.right) thumbs.scrollLeft += box.left - strip.left;
      } else {
        thumb.removeAttribute('aria-current');
      }
    });
    const prev = this.querySelector('[data-pdp-prev]');
    const next = this.querySelector('[data-pdp-next]');
    if (prev) prev.disabled = index <= 0;
    if (next) next.disabled = index >= list.children.length - 1;
  }

  /* ---------- 3D models and AR ---------- */

  #initModels() {
    const json = this.querySelector('[data-pdp-models]');
    if (!json || !window.Shopify?.loadFeatures) return;

    const setupXr = (errors) => {
      if (errors) return;
      if (!window.ShopifyXR) {
        document.addEventListener('shopify_xr_initialized', () => setupXr(), { once: true });
        return;
      }
      try {
        window.ShopifyXR.addModels(JSON.parse(json.textContent));
        window.ShopifyXR.setupXRElements();
      } catch (error) {
        console.error('[main-product] XR setup failed', error);
      }
    };

    window.Shopify.loadFeatures([
      { name: 'shopify-xr', version: '1.0', onLoad: setupXr },
      {
        name: 'model-viewer-ui',
        version: '1.0',
        onLoad: (errors) => {
          if (errors || !window.Shopify.ModelViewerUI) return;
          this.querySelectorAll('model-viewer').forEach((viewer) => new window.Shopify.ModelViewerUI(viewer));
        },
      },
    ]);
  }

  /* ---------- Helpers ---------- */

  #announce(message) {
    const live = this.querySelector('[data-pdp-live]');
    if (!live || !message) return;
    live.textContent = '';
    requestAnimationFrame(() => {
      live.textContent = message;
    });
  }

  #motionOK() {
    return document.documentElement.dataset.motion !== 'off' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
}

if (!customElements.get('main-product')) {
  customElements.define('main-product', MainProduct);
}
