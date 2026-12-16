# Temple de Acero — Acero Shopify Theme (v1.0.0)

**Acero** is a modern editorial Shopify Online Store 2.0 theme built with a full sections-everywhere architecture, native `color_scheme_group` support, modular ES module web components, and WCAG-focused accessibility and RTL internationalization.

---

## Overview & Key Capabilities

- **Online Store 2.0 Architecture:** JSON templates across storefront pages (`index.json`, `product.json`, `collection.json`, `cart.json`, `search.json`, `blog.json`, `article.json`, `page.json`, etc.), plus `header-group.json` and `footer-group.json` section groups.
- **Reusable Theme Blocks:** 22 modular blocks in `blocks/` (including `main-menu`, `predictive-search`, `variant-picker`, `quantity-selector`, `price`, `featured-collection`, `container`, `card`, `video`, and more).
- **Native Color Schemes (`color_scheme_group`):** Configurable schemes in `config/settings_schema.json` mapped to CSS custom properties in `snippets/theme-styles.liquid` (Obsidian `#1D2422`, Deep Olive `#343D34`, and Chalk `#F0F0E7` defaults with `#CFD58A` accent/button roles).
- **Typography & Surface Geometry:** Configurable `type_primary_font` (`archivo_n4` default) and `type_heading_font` (`archivo_n8` default) loaded with `font-display: swap`, plus independent `Sharp`, `Rounded`, and `Pill` border-radius tokens for buttons, cards, and forms.
- **Editorial & Merchandising Sections:**
  - **Storefront & Storytelling:** `hero`, `ticker`, `prime` (sticky image story), `goals` (asymmetric category grid), `range` (product slider), `spotlight` (single product showcase), `label` (comparison table), `stacks` (curated multi-product sets), `recover` (parallax image), `assurance`, `close` (newsletter), and `custom-liquid`.
  - **Product Detail Page (PDP):** `main-product` (sticky two-column layout, photo/swatch/button/dropdown variant pickers, selling plans, pickup availability, gift card recipient form, sticky add-to-cart bar, media zoom, 3D model & video support), plus companion sections `product-formula`, `product-editorial`, `product-timing`, `product-faq`, `related-products`, and `quick-view-product`.
- **Interactive Cart & Predictive Search:**
  - **Slide-out Cart Drawer (`<s-cart>`):** Live partial updates, free-shipping progress bar (`free_shipping_threshold`), selective item checkout (`s-cart-select`), discount code application, order notes, and collection-based upsells (`cart_upsell_collection`).
  - **Predictive Search (`<s-live-form>` / `<s-predictive-search>`):** WAI-ARIA combobox navigation across products, collections, articles, and pages, with quick-browse collection links before typing.
- **Accessibility, Performance & Localization:**
  - Dynamic `dir` attribute from `request.locale.direction`, CSS logical properties, `<bdi>`-wrapped prices, and 35+ locale files in `locales/`.
  - Global `#sr-announcer` live region, skip-to-content link, focus-managed `<dialog>` drawers/modals, and `prefers-reduced-motion` support (`animations_enabled`).
  - `<script type="importmap">` (`snippets/import-map.liquid`) loading `@shopify/standard-events` and `@theme/*` ES modules without a runtime bundler.

---

## Directory Structure

```text
├── assets/         # Compiled styles (styles.min.css), section CSS, ES modules (s-*.js, section-*.js), SVG icons
├── blocks/         # 22 reusable theme blocks (main-menu, predictive-search, variant-picker, etc.)
├── config/         # Theme settings schema (settings_schema.json) and active configuration (settings_data.json)
├── layout/         # Base layouts (theme.liquid, password.liquid)
├── locales/        # Storefront and schema translations across 35+ languages (including RTL)
├── sections/       # 42 storefront sections + header-group.json and footer-group.json
├── snippets/       # 44 Liquid partials (cart drawer, PDP controls, filters, import-map, theme-styles, etc.)
├── templates/      # JSON storefront templates, gift_card.liquid, and customers/* account templates
├── .theme-check.yml
├── Acero-1.0.0.zip
└── Doc/            # Folder-by-folder documentation & GitBook source
```

---

## Development & Deployment

- **Theme Check:** Configured via `.theme-check.yml`.
- **Installation:** Upload `Acero-1.0.0.zip` in **Shopify Admin → Online Store → Themes → Add theme → Upload zip file**, or connect the repository via Shopify CLI (`shopify theme dev` / `shopify theme push`).
- **Documentation:** [https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs](https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs) (`Doc/`)
- **Support Portal:** [https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support](https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support) (`vaibhavlonbale.nonstop@gmail.com` · [Contact Form](https://www.nonstopinfotech.com/contact-us/))
- **Theme Metadata:** Configured in `config/settings_schema.json` under `theme_info` (`Acero` v1.0.0 by **Nonstop Infotech**).
