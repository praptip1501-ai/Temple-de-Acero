# Layouts (`layout/`)

Complete technical reference for all HTML document wrappers in `layout/` (**2 files**).

## Table of Contents
- [`layout/theme.liquid`](#theme-liquid)
- [`layout/password.liquid`](#password-liquid)

---

<a id="password-liquid"></a>
## `layout/password.liquid`

Minimal standalone HTML shell used for `templates/password.json`. Loads `meta-tags`, `styles.min.css`, `theme-styles`, `content_for_header`, `skip-link`, `#main-content`, and `command-polyfill`.

- **Section groups:** None
- **Rendered snippets:** [`snippets/command-polyfill.liquid`](./snippet.md), [`snippets/meta-tags.liquid`](./snippet.md), [`snippets/skip-link.liquid`](./snippet.md), [`snippets/theme-styles.liquid`](./snippet.md)
- **Blocks invoked:** None
- **Named partials:** None
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None

---

<a id="theme-liquid"></a>
## `layout/theme.liquid`

Primary storefront shell rendered for all normal routes. Sets RTL/LTR direction from `request.locale.direction`, declares `<head>` (`import-map`, `meta-tags`, preloaded `styles.min.css`, `theme-styles`, `standard-actions-config`, `content_for_header`), renders `header-group`, global `<dialog>` overlays (Predictive Search, Cart Drawer with `<s-cart>` & `<s-cart-select>`, Quick Add Modal), `main-content`, `footer-group`, homepage `day-clock`, global scripts, `<s-notification>`, `#sr-announcer`, and `command-polyfill`.

- **Section groups:** [`sections/header-group.json`](./section.md), [`sections/footer-group.json`](./section.md)
- **Rendered snippets:** [`snippets/cart-discount-code.liquid`](./snippet.md), [`snippets/cart-discount-list.liquid`](./snippet.md), [`snippets/cart-drawer.liquid`](./snippet.md), [`snippets/cart-line-item.liquid`](./snippet.md), [`snippets/cart-upsell.liquid`](./snippet.md), [`snippets/command-polyfill.liquid`](./snippet.md), [`snippets/day-clock.liquid`](./snippet.md), [`snippets/free-shipping-progress.liquid`](./snippet.md), [`snippets/import-map.liquid`](./snippet.md), [`snippets/meta-tags.liquid`](./snippet.md), [`snippets/notification-host.liquid`](./snippet.md), [`snippets/quick-add-modal.liquid`](./snippet.md), [`snippets/skip-link.liquid`](./snippet.md), [`snippets/sr-announcer.liquid`](./snippet.md), [`snippets/standard-actions-config.liquid`](./snippet.md), [`snippets/theme-scripts.liquid`](./snippet.md), [`snippets/theme-styles.liquid`](./snippet.md), [`snippets/unit-price.liquid`](./snippet.md)
- **Blocks invoked:** [`blocks/button.liquid`](./block.md), [`blocks/card.liquid`](./block.md), [`blocks/image.liquid`](./block.md), [`blocks/predictive-search.liquid`](./block.md), [`blocks/price.liquid`](./block.md), [`blocks/text.liquid`](./block.md)
- **Named partials:** `cart-drawer`, `cart-drawer-count`, `cart-drawer-footer`, `predictive-meta`, `predictive-results`
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** `assets/accordion.js`, `assets/chapter-reveal.js`, `assets/s-card-add.js`, `assets/s-cart-select.js`, `assets/s-live-form.js`, `assets/s-predictive-search.js`

### Predictive Search & Cart Drawer Behavior in `theme.liquid`
- **Predictive Search (`{% block 'predictive-search' %}`):** Wraps `<form action="{{ routes.search_url }}">` inside `<s-live-form partial="predictive-results,predictive-meta" debounce="300" data-no-url-sync>`. Renders grouped WAI-ARIA `role="listbox"` results across **Products** (up to 8), **Collections** (up to 4 matching store collections), **Articles** (up to 4), and **Pages** (up to 4), with `data-ps-result-count` screen-reader live announcements.
- **Cart Drawer (`{% render 'cart-drawer' %}`):** Hosts `<s-cart id="cart-drawer-items" data-partials="cart-drawer,cart-count,cart-drawer-count,cart-drawer-footer">` and `<s-cart-select>` with selective line holding, free-shipping progress, `unit-price` display, `cart-upsell`, `cart-discount-list`, `cart-discount-code`, and accelerated checkout buttons.
