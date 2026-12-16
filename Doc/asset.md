# Assets (`assets/`)

Complete inventory of all **92 assets**: **40** ES module JavaScript files, **24** CSS stylesheets, and **28** inline SVG icons.

## Table of Contents
- [JavaScript Modules (40)](#javascript-modules)
- [Stylesheets (24)](#stylesheets)
- [SVG Icons (28)](#svg-icons)

---

<a id="javascript-modules"></a>
## 1. JavaScript Modules (40 files)

Loaded natively as ES modules via `<script type="importmap">` ([`snippets/import-map.liquid`](./snippet.md#import-map)).

| File | Purpose & Responsibility |
|---|---|
| `assets/accordion.js` | One smooth open/close for every collapsible on the site: any <details data-accordion>. The <details> stays native (keyboard, find-in-page and no-JS all work); this animates its hei |
| `assets/cart-feedback.js` | ES module controller |
| `assets/chapter-reveal.js` | Homepage chapter entrance. Every chapter below the fold waits hidden ([data-chapter-wait]) and plays the same entrance when it scrolls in ([data-chapter-in]): time line, then headi |
| `assets/char-limit.js` | Character limit for textareas rendered by snippets/form-field with `char_limit`. maxlength stops typing and pasting at the limit; this keeps the counter under the field in step and |
| `assets/customer-addresses.js` | Customer addresses controller: toggles add/edit address drawers, initializes Shopify's CountryProvinceSelector, and confirms address deletion. |
| `assets/day-clock.js` | <day-clock> follows the homepage chapters ([data-chapter-time]). It switches the moment a chapter's own timestamp line (.chapter-eyebrow) is fully on screen, and switches back when |
| `assets/live-region.js` | ES module controller |
| `assets/page-view-event-init.js` | ES module controller |
| `assets/page-view-event.js` | ES module controller |
| `assets/quantity-rules.js` | Shared quantity-rule helpers for product and cart quantity controls. Shopify quantity rules define a minimum, optional maximum, and increment. |
| `assets/s-card-add.js` | <s-card-add> — One-tap add to cart for a product card (adds the first available variant). Product cards sit inside the collection filter form, so they can't hold a product <form>. |
| `assets/s-cart-select.js` | <s-cart-select> — "choose what goes to checkout" for the cart drawer. Checkout always takes the whole cart, so an unticked line is moved out of the cart into a "Not in this order" |
| `assets/s-cart.js` | ES module controller |
| `assets/s-collection-views.js` | <s-collection-views> — Collections page view switcher Buttons target this element with Invoker Commands (`commandfor` = this id, `command` = `--view-grid`, `--view-list` or `--view |
| `assets/s-dialog.js` | <s-dialog> — Dialog Web Component Handles backdrop-click-to-close for native <dialog> modals. Open/close and password visibility are driven by Invoker Commands. Focus management (W |
| `assets/s-gift-card.js` | ES module controller |
| `assets/s-live-form.js` | ES module controller |
| `assets/s-localization-dropdown.js` | ES module controller |
| `assets/s-mobile-nav.js` | ES module controller |
| `assets/s-nav-dropdown.js` | <s-nav-dropdown> — header navigation dropdown for a nav item that has a submenu. Each nav item that has children renders a plain link next to a separate toggle button (`[data-nav-d |
| `assets/s-notification.js` | <s-notification> — Notification/Toast Web Component Manages toast creation, stacking, auto-dismiss, and pause-on-hover. Listen for `s-notification:add` events on `document` to crea |
| `assets/s-predictive-search.js` | <s-predictive-search> — Predictive search combobox controller. Implements the WAI-ARIA combobox pattern on top of <s-live-form>: - Manages aria-expanded on the search input when re |
| `assets/s-product-form.js` | ES module controller |
| `assets/s-product-image-zoom.js` | <s-product-image-zoom> — PDP image zoom preloader. Gallery buttons still open native dialogs declaratively via commandfor/show-modal. This component only warms the selected zoom im |
| `assets/s-quantity-selector.js` | <s-quantity-selector> — Quantity selector with decrement/increment buttons, clamping to [min, max], and sr-only live-region announcements. Commands (dispatched via commandfor/comma |
| `assets/s-quick-add-modal.js` | ES module controller |
| `assets/s-sort-dropdown.js` | <s-sort-dropdown> — Custom sort menu for collection and search toolbars. Wraps a trigger button and a panel of `sort_by` radio inputs that live inside the page's <s-live-form>, so |
| `assets/s-sticky-header.js` | <s-sticky-header> — Keeps the header pinned to the top of the viewport, tucks it away while the shopper is actively scrolling, and glides it back down from the top once scrolling s |
| `assets/s-variant-picker.js` | ES module controller |
| `assets/s-video.js` | <s-video> — Click-to-load video player web component. Clicking [data-play] replaces the poster with the iframe/video from <template data-video>. Injects preconnect hints on hover/f |
| `assets/s-view-event.js` | ES module controller |
| `assets/s-wordmark-reveal.js` | <s-wordmark-reveal> — Plays the footer wordmark's letter-by-letter entrance the first time it scrolls into view. The letters themselves are styled in assets/section-footer.css. Sta |
| `assets/section-main-collection.js` | <s-filter-layout data-sidebar data-panel-id="…" [data-default-open]> Desktop (64rem and up): the Filter button opens the filter panel in place, as a left column that slides in and |
| `assets/section-main-product.js` | <main-product>: product page behaviour for sections/main-product.liquid. - Variant change: each option value input carries the variant id it leads to (data-variant-id from blocks/v |
| `assets/section-range.js` | <range-slider> drives the product slider's arrows and progress hairline. Scrolling is native (swipe, trackpad, keyboard on the focusable track); the arrows scroll by one visible pa |
| `assets/section-related-products.js` | <related-products> fetches Shopify product recommendations through the Section Rendering API when it nears the viewport and swaps in the rendered shelf. If there are none, it stays |
| `assets/section-spotlight.js` | <spotlight-product> keeps the spotlight's price and add-to-cart state in step with the chosen variant. The native product form already submits the selected variant id; this script |
| `assets/section-ticker.js` | <ticker-strip> toggles the ticker's paused state from its pause button. The animation itself is CSS; this element only flips data-paused and keeps the button's pressed state and ac |
| `assets/standard-actions-override.js` | ES module controller |
| `assets/view-transition.js` | Runs a callback inside a view transition when supported and the user hasn't opted into "prefers-reduced-motion". Falls back to calling the callback directly. Returns a promise that |

---

<a id="stylesheets"></a>
## 2. Stylesheets (24 files)

| File | Description |
|---|---|
| `assets/day-clock.css` | Day clock. Difference blending keeps it legible over Obsidian, Olive and Chalk without a background plate. |
| `assets/section-assurance.css` | Assurance strip: hairline dividers between promises, like the ruled footer of a spec sheet. |
| `assets/section-close.css` | Newsletter close: the arrow leans forward on hover, exit faster than entry. |
| `assets/section-footer.css` | Footer: the store name as a full-width wordmark sized from its own length, square controls, quiet link motion. |
| `assets/section-goals.css` | Shop by goal: an editorial mosaic. The lead goal is double size; the rest step down beside it, so the grid never reads as a row of equal boxes. |
| `assets/section-hero.css` | Hero chapter. The scrim reaches solid Obsidian at the base so the next chapter continues the scene instead of starting a new one. |
| `assets/section-label.css` | Nutrition label: drawn like a real panel. Rule weights carry the hierarchy (10px head, 5px emphasis, 1px rows), as on printed labels. |
| `assets/section-main-blog.css` | Content pages (journal, article, contact, collections index, 404): square controls, quiet image drift on hover. |
| `assets/section-main-cart.css` | Cart page: square controls with the theme's press feedback; exits faster than entries. |
| `assets/section-main-collection.css` | Collection and search listings: square controls with the theme's press feedback; exits faster than entries. |
| `assets/section-main-product.css` | Main product: the spec sheet. Numbered media plates beside a ruled data column. Square corners, no shadows. |
| `assets/section-prime.css` | Sticky image story. Steps rise into place as they enter the viewport, driven by scroll rather than a timer, so there is nothing to pause. |
| `assets/section-product-editorial.css` | In use: a bottom-weighted scrim keeps the caption legible over any photograph. |
| `assets/section-product-faq.css` | Questions: the plus turns to a cross on open; exits are faster than entries. |
| `assets/section-product-formula.css` | What's inside: rows settle in as they scroll into view, dose figures last. Scroll-driven, so nothing runs on a timer. |
| `assets/section-product-timing.css` | Where it fits: one continuous rule (vertical on mobile, horizontal from md) with a square marker per moment. |
| `assets/section-range.css` | The range: the track starts on the page margin and bleeds off the end edge, so the row reads as continuing past the screen. |
| `assets/section-recover.css` | Parallax image: the media is taller than the section and drifts with a scroll-driven animation. Still by default; motion only when allowed. |
| `assets/section-related-products.css` | Related products: the shelf rises in once it loads, so the late arrival reads as intentional. |
| `assets/section-spotlight.css` | Product spotlight: a specimen sheet. The detail inset breaks the main frame toward the data column. |
| `assets/section-stacks.css` | Product stacks: each row reads as an equation, A + B + C = together. The "+" sits in the gutter between cards, centered on the image. |
| `assets/section-ticker.css` | Ticker chapter. Citron is the brand's single accent; Obsidian text on it measures 10.2:1. |
| `assets/styles.min.css` | ! tailwindcss v4.3.2 \| MIT License \| https://tailwindcss.com |
| `assets/template-gift-card.css` | Gift card page: square controls with the theme's press feedback, and a clean printed card. |

---

<a id="svg-icons"></a>
## 3. Inline SVG Icons (28 files)

Rendered inline using Shopify's `inline_asset_content` filter so icons inherit `currentColor` cleanly across dark/light schemes.

| File | Usage |
|---|---|
| `assets/icon-account.svg` | `{{ 'icon-account.svg' | inline_asset_content }}` |
| `assets/icon-arrow-right.svg` | `{{ 'icon-arrow-right.svg' | inline_asset_content }}` |
| `assets/icon-cart.svg` | `{{ 'icon-cart.svg' | inline_asset_content }}` |
| `assets/icon-check.svg` | `{{ 'icon-check.svg' | inline_asset_content }}` |
| `assets/icon-chevron-down.svg` | `{{ 'icon-chevron-down.svg' | inline_asset_content }}` |
| `assets/icon-chevron-left.svg` | `{{ 'icon-chevron-left.svg' | inline_asset_content }}` |
| `assets/icon-chevron-right.svg` | `{{ 'icon-chevron-right.svg' | inline_asset_content }}` |
| `assets/icon-eye.svg` | `{{ 'icon-eye.svg' | inline_asset_content }}` |
| `assets/icon-filter.svg` | `{{ 'icon-filter.svg' | inline_asset_content }}` |
| `assets/icon-flask.svg` | `{{ 'icon-flask.svg' | inline_asset_content }}` |
| `assets/icon-leaf.svg` | `{{ 'icon-leaf.svg' | inline_asset_content }}` |
| `assets/icon-lock.svg` | `{{ 'icon-lock.svg' | inline_asset_content }}` |
| `assets/icon-menu.svg` | `{{ 'icon-menu.svg' | inline_asset_content }}` |
| `assets/icon-minus.svg` | `{{ 'icon-minus.svg' | inline_asset_content }}` |
| `assets/icon-plus.svg` | `{{ 'icon-plus.svg' | inline_asset_content }}` |
| `assets/icon-return.svg` | `{{ 'icon-return.svg' | inline_asset_content }}` |
| `assets/icon-search.svg` | `{{ 'icon-search.svg' | inline_asset_content }}` |
| `assets/icon-social-facebook.svg` | `{{ 'icon-social-facebook.svg' | inline_asset_content }}` |
| `assets/icon-social-instagram.svg` | `{{ 'icon-social-instagram.svg' | inline_asset_content }}` |
| `assets/icon-social-pinterest.svg` | `{{ 'icon-social-pinterest.svg' | inline_asset_content }}` |
| `assets/icon-social-strava.svg` | `{{ 'icon-social-strava.svg' | inline_asset_content }}` |
| `assets/icon-social-tiktok.svg` | `{{ 'icon-social-tiktok.svg' | inline_asset_content }}` |
| `assets/icon-social-x.svg` | `{{ 'icon-social-x.svg' | inline_asset_content }}` |
| `assets/icon-social-youtube.svg` | `{{ 'icon-social-youtube.svg' | inline_asset_content }}` |
| `assets/icon-tag.svg` | `{{ 'icon-tag.svg' | inline_asset_content }}` |
| `assets/icon-trash.svg` | `{{ 'icon-trash.svg' | inline_asset_content }}` |
| `assets/icon-truck.svg` | `{{ 'icon-truck.svg' | inline_asset_content }}` |
| `assets/icon-x.svg` | `{{ 'icon-x.svg' | inline_asset_content }}` |
