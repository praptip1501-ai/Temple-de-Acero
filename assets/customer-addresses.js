/**
 * Customer addresses controller: toggles add/edit address drawers, initializes Shopify's
 * CountryProvinceSelector, and confirms address deletion.
 */
class CustomerAddresses extends HTMLElement {
  #ac;

  connectedCallback() {
    this.#ac = new AbortController();
    const opts = { signal: this.#ac.signal };

    this.#initCountrySelectors();

    this.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!target) return;

      const toggle = target.closest('[data-address-toggle]');
      if (toggle instanceof HTMLButtonElement) {
        const panel = document.getElementById(toggle.getAttribute('aria-controls') || '');
        if (!panel) return;
        const expanded = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!expanded));
        panel.hidden = expanded;
        return;
      }

      const cancel = target.closest('[data-address-cancel]');
      if (cancel instanceof HTMLButtonElement) {
        const panel = cancel.closest('[data-address-panel]');
        if (!panel) return;
        panel.hidden = true;
        const toggleBtn = this.querySelector(`[aria-controls="${panel.id}"]`);
        toggleBtn?.setAttribute('aria-expanded', 'false');
        toggleBtn?.focus();
      }
    }, opts);

    this.addEventListener('submit', (event) => {
      const form = event.target instanceof HTMLFormElement ? event.target : null;
      if (!form || !form.matches('[data-address-delete-form]')) return;
      const msg = form.dataset.confirmMessage;
      if (msg && !window.confirm(msg)) {
        event.preventDefault();
      }
    }, opts);
  }

  disconnectedCallback() {
    this.#ac?.abort();
  }

  #initCountrySelectors() {
    if (!window.Shopify?.CountryProvinceSelector) return;

    this.querySelectorAll('[data-address-country-select]').forEach((select) => {
      if (!(select instanceof HTMLSelectElement)) return;
      const formId = select.dataset.formId || '';
      const provinceSelect = document.getElementById(`AddressProvince_${formId}`);
      const provinceContainer = document.getElementById(`AddressProvinceContainer_${formId}`);
      if (!provinceSelect || !provinceContainer) return;

      new window.Shopify.CountryProvinceSelector(select.id, provinceSelect.id, {
        hideElement: provinceContainer.id,
      });
    });
  }
}

if (!customElements.get('customer-addresses')) {
  customElements.define('customer-addresses', CustomerAddresses);
}
