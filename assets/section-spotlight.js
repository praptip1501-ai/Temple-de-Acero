/**
 * <spotlight-product> keeps the spotlight's price and add-to-cart state in step with the chosen variant.
 * The native product form already submits the selected variant id; this script only updates what the
 * visitor sees, so the section keeps working without JavaScript.
 */
const srOnly = (text) => {
  const span = document.createElement('span');
  span.className = 'sr-only';
  span.textContent = text;
  return span;
};

const money = (text) => {
  const bdi = document.createElement('bdi');
  bdi.textContent = text;
  return bdi;
};

class SpotlightProduct extends HTMLElement {
  connectedCallback() {
    const data = this.querySelector('[data-spotlight-variants]');
    this.select = this.querySelector('[data-spotlight-variant]');
    if (!data || !this.select) return;

    try {
      this.variants = JSON.parse(data.textContent);
    } catch {
      return;
    }

    this.price = this.querySelector('[data-spotlight-price]');
    this.add = this.querySelector('[data-spotlight-add]');
    this.dynamic = this.querySelector('.spotlight__dynamic');
    this.onChange = () => this.update();
    this.select.addEventListener('change', this.onChange);
  }

  disconnectedCallback() {
    this.select?.removeEventListener('change', this.onChange);
  }

  update() {
    const variant = this.variants.find((v) => String(v.id) === this.select.value);
    if (!variant) return;

    if (this.price) {
      const { labelSale, labelRegular, labelUnit, labelUnitSep } = this.price.dataset;
      const nodes = [];
      if (variant.compare) {
        const was = document.createElement('s');
        was.className = 'ms-3 text-base font-normal text-[var(--scheme-muted)]';
        was.append(money(variant.compare));
        nodes.push(srOnly(labelSale || ''), money(variant.price), srOnly(labelRegular || ''), was);
      } else {
        nodes.push(money(variant.price));
      }
      if (variant.unit_price && variant.unit_ref) {
        const unit = document.createElement('span');
        unit.className = 'unit-price tabular-nums block pt-1 text-sm font-normal text-[var(--scheme-muted)]';
        const slash = document.createElement('span');
        slash.setAttribute('aria-hidden', 'true');
        slash.textContent = '/';
        unit.append(
          srOnly(labelUnit || ''),
          money(variant.unit_price),
          slash,
          srOnly(` ${labelUnitSep || ''} `),
          document.createTextNode(variant.unit_ref),
        );
        nodes.push(unit);
      }
      this.price.replaceChildren(...nodes);
      this.price.removeAttribute('data-updated');
      void this.price.offsetWidth;
      this.price.setAttribute('data-updated', '');
    }

    if (this.add) {
      this.add.disabled = !variant.available;
      if (variant.available) {
        this.add.removeAttribute('aria-disabled');
        this.add.textContent = this.add.dataset.labelAdd;
      } else {
        this.add.setAttribute('aria-disabled', 'true');
        this.add.textContent = this.add.dataset.labelSoldOut;
      }
    }

    if (this.dynamic) {
      this.dynamic.hidden = !variant.available;
    }
  }
}

if (!customElements.get('spotlight-product')) {
  customElements.define('spotlight-product', SpotlightProduct);
}
