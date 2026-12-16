# Locales & RTL Support (`locales/`)

Complete reference for all **57 translation files** (**35** storefront locales + **22** Theme Editor schema locales) and Right-to-Left layout handling.

## 1. Storefront Locales (35 files)
Primary translation file: `locales/en.default.json`

### Top-Level Storefront Keys
- `404`
- `general`
- `accessibility`
- `blog`
- `cart`
- `contact`
- `collections`
- `header`
- `footer`
- `gift_card`
- `page`
- `password`
- `product`
- `products`
- `filters`
- `forms`
- `search`
- `localization`
- `home`
- `sections`
- `newsletter`
- `shopify_library`
- `customer`

### Included Storefront Locale Files
- `locales/ar.json`
- `locales/bg.json`
- `locales/cs.json`
- `locales/da.json`
- `locales/de.json`
- `locales/el.json`
- `locales/en.default.json`
- `locales/es-ES.json`
- `locales/es.json`
- `locales/fi.json`
- `locales/fr.json`
- `locales/he.json`
- `locales/hr.json`
- `locales/hu.json`
- `locales/id.json`
- `locales/it.json`
- `locales/ja.json`
- `locales/ko.json`
- `locales/lt.json`
- `locales/nb.json`
- `locales/nl.json`
- `locales/pl.json`
- `locales/pt-BR.json`
- `locales/pt-PT.json`
- `locales/ro.json`
- `locales/ru.json`
- `locales/sk.json`
- `locales/sl.json`
- `locales/sv.json`
- `locales/th.json`
- `locales/tr.json`
- `locales/ur.json`
- `locales/vi.json`
- `locales/zh-CN.json`
- `locales/zh-TW.json`

---

## 2. Theme Editor Schema Locales (22 files)
Primary schema translation file: `locales/en.default.schema.json`

### Top-Level Schema Keys
- `general`
- `direction`
- `settings`
- `variants`
- `blocks`
- `typography`
- `sections`
- `shopify_library`

### Included Schema Locale Files
- `locales/ar.schema.json`
- `locales/cs.schema.json`
- `locales/da.schema.json`
- `locales/de.schema.json`
- `locales/en.default.schema.json`
- `locales/es-ES.schema.json`
- `locales/es.schema.json`
- `locales/fi.schema.json`
- `locales/fr.schema.json`
- `locales/he.schema.json`
- `locales/it.schema.json`
- `locales/ja.schema.json`
- `locales/ko.schema.json`
- `locales/pl.schema.json`
- `locales/pt-BR.schema.json`
- `locales/pt-PT.schema.json`
- `locales/sv.schema.json`
- `locales/th.schema.json`
- `locales/tr.schema.json`
- `locales/ur.schema.json`
- `locales/zh-CN.schema.json`
- `locales/zh-TW.schema.json`

---

## 3. RTL & Currency Formatting
- `layout/theme.liquid` and `layout/password.liquid` apply `dir="{{ request.locale.direction | default: 'ltr' }}"` directly from Shopify's active locale.
- All stylesheets use logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `inset-inline-start`, `inset-inline-end`), `rtl:-scale-x-100` for directional arrows (`snippets/icon-line-arrow.liquid`), `html[dir='rtl'] .footer-link` in `assets/section-footer.css`, and RTL ticker track keyframes in `assets/section-ticker.css`.
- Monetary amounts wrap inside `<bdi>` for consistent bidirectional number rendering.
