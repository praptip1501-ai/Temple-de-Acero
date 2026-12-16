/**
 * <s-product-media> wraps compact product media frames (quick view, product spotlight).
 * - Loads Shopify's 3D model viewer UI and View in your space (AR) when the frames include a model.
 *   The models list comes from a child <script type="application/json" data-product-models>.
 * - Pauses uploaded videos, YouTube/Vimeo players and 3D models when a surrounding <dialog> closes
 *   or the element leaves the page, so nothing keeps playing out of sight.
 */
class SProductMedia extends HTMLElement {
  #dialog = null;
  #onDialogClose = () => this.pause();

  connectedCallback() {
    this.#initModels();
    this.#dialog = this.closest('dialog');
    this.#dialog?.addEventListener('close', this.#onDialogClose);
  }

  disconnectedCallback() {
    this.#dialog?.removeEventListener('close', this.#onDialogClose);
    this.#dialog = null;
    this.pause();
  }

  pause() {
    this.querySelectorAll('video').forEach((video) => video.pause());
    this.querySelectorAll('iframe[data-product-media-iframe]').forEach((iframe) => {
      const target = iframe.contentWindow;
      if (!target) return;
      if (iframe.src.includes('youtube')) {
        target.postMessage(JSON.stringify({ event: 'command', func: 'pauseVideo', args: '' }), '*');
      } else if (iframe.src.includes('vimeo')) {
        target.postMessage(JSON.stringify({ method: 'pause' }), '*');
      }
    });
    this.querySelectorAll('model-viewer').forEach((viewer) => viewer.pause?.());
  }

  #initModels() {
    const json = this.querySelector('[data-product-models]');
    if (!json || !this.querySelector('model-viewer') || !window.Shopify?.loadFeatures) return;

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
        console.error('[s-product-media] XR setup failed', error);
      }
    };

    window.Shopify.loadFeatures([
      { name: 'shopify-xr', version: '1.0', onLoad: setupXr },
      {
        name: 'model-viewer-ui',
        version: '1.0',
        onLoad: (errors) => {
          if (errors || !window.Shopify.ModelViewerUI) return;
          this.querySelectorAll('model-viewer').forEach((viewer) => {
            if (viewer.dataset.uiReady) return;
            viewer.dataset.uiReady = 'true';
            new window.Shopify.ModelViewerUI(viewer);
          });
        },
      },
    ]);
  }
}

if (!customElements.get('s-product-media')) customElements.define('s-product-media', SProductMedia);
