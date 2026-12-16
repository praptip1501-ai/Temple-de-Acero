# Templates (`templates/`)

Complete specification for all **22 templates** across storefront views and classic customer accounts.

## Table of Contents
- [`templates/404.json`](#404-json)
- [`templates/article.json`](#article-json)
- [`templates/blog.json`](#blog-json)
- [`templates/cart.json`](#cart-json)
- [`templates/collection.json`](#collection-json)
- [`templates/customers/account.json`](#customers-account-json)
- [`templates/customers/activate_account.json`](#customers-activate_account-json)
- [`templates/customers/addresses.json`](#customers-addresses-json)
- [`templates/customers/login.json`](#customers-login-json)
- [`templates/customers/order.json`](#customers-order-json)
- [`templates/customers/register.json`](#customers-register-json)
- [`templates/customers/reset_password.json`](#customers-reset_password-json)
- [`templates/gift_card.liquid`](#gift_card-liquid)
- [`templates/index.json`](#index-json)
- [`templates/list-collections.json`](#list-collections-json)
- [`templates/page.contact.json`](#page-contact-json)
- [`templates/page.json`](#page-json)
- [`templates/page.support.json`](#page-support-json)
- [`templates/password.json`](#password-json)
- [`templates/product.json`](#product-json)
- [`templates/product.quick-view.json`](#product-quick-view-json)
- [`templates/search.json`](#search-json)

---

<a id="404-json"></a>
## `templates/404.json`

- **Source file:** `templates/404.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-404`](./section.md#main-404) | — | `{}` |

---

<a id="article-json"></a>
## `templates/article.json`

- **Source file:** `templates/article.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-article`](./section.md#main-article) | — | `{}` |

---

<a id="blog-json"></a>
## `templates/blog.json`

- **Source file:** `templates/blog.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main", "goals"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-blog`](./section.md#main-blog) | — | `{"intro": "<p>Stories, material guides and studio notes, written for the hours that count.</p>"}` |
| `goals` | [`collection-goals`](./section.md#collection-goals) | `goal-1` (`goal`), `goal-2` (`goal`), `goal-3` (`goal`), `goal-4` (`goal`) | `{"color_scheme": "scheme-1", "eyebrow": "Explore", "show_count": true, "show_all": true}` |

---

<a id="cart-json"></a>
## `templates/cart.json`

- **Source file:** `templates/cart.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-cart`](./section.md#main-cart) | — | `{}` |

---

<a id="collection-json"></a>
## `templates/collection.json`

- **Source file:** `templates/collection.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["goals", "main", "assurance"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `goals` | [`collection-goals`](./section.md#collection-goals) | `goal-1` (`goal`), `goal-2` (`goal`), `goal-3` (`goal`), `goal-4` (`goal`) | `{"color_scheme": "scheme-1", "eyebrow": "Explore", "show_count": true, "show_all": true}` |
| `main` | [`main-collection`](./section.md#main-collection) | — | `{}` |
| `assurance` | [`assurance`](./section.md#assurance) | `shipping` (`promise`), `returns` (`promise`), `checkout` (`promise`), `batch` (`promise`) | `{"label": "Before you buy", "color_scheme": "scheme-3"}` |

---

<a id="customers-account-json"></a>
## `templates/customers/account.json`

- **Source file:** `templates/customers/account.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-account`](./section.md#main-account) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-activate_account-json"></a>
## `templates/customers/activate_account.json`

- **Source file:** `templates/customers/activate_account.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-activate-account`](./section.md#main-activate-account) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-addresses-json"></a>
## `templates/customers/addresses.json`

- **Source file:** `templates/customers/addresses.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-addresses`](./section.md#main-addresses) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-login-json"></a>
## `templates/customers/login.json`

- **Source file:** `templates/customers/login.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-login`](./section.md#main-login) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-order-json"></a>
## `templates/customers/order.json`

- **Source file:** `templates/customers/order.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-order`](./section.md#main-order) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-register-json"></a>
## `templates/customers/register.json`

- **Source file:** `templates/customers/register.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-register`](./section.md#main-register) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="customers-reset_password-json"></a>
## `templates/customers/reset_password.json`

- **Source file:** `templates/customers/reset_password.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-reset-password`](./section.md#main-reset-password) | — | `{"color_scheme": "scheme-3"}` |

---

<a id="gift_card-liquid"></a>
## `templates/gift_card.liquid`

- **Source file:** `templates/gift_card.liquid`
- **Layout:** `none` (standalone print-friendly HTML)

### Details


### Included Assets & Snippets
- Snippets: `meta-tags`, `theme-styles`, `skip-link`, `sr-announcer`
- Stylesheet: `assets/template-gift-card.css`
- Script: `assets/s-gift-card.js`

---

<a id="index-json"></a>
## `templates/index.json`

- **Source file:** `templates/index.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["hero", "ticker", "prime", "goals", "range", "spotlight", "label", "stacks", "recover", "close"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `hero` | [`hero`](./section.md#hero) | `heading` (`heading`), `text` (`text`), `buttons` (`buttons`) | `{"height": "large", "content_position": "bottom-start", "overlay": 70, "timestamp": "", "next_label": ""}` |
| `ticker` | [`ticker`](./section.md#ticker) | `item-1` (`item`), `item-2` (`item`), `item-3` (`item`), `item-4` (`item`) | `{"color_scheme": "horizon", "speed": 60, "separator": "/", "show_pause": true}` |
| `prime` | [`prime`](./section.md#prime) | `step-1` (`step`), `step-2` (`step`), `step-3` (`step`), `button` (`button`) | `{"image_position": "end", "color_scheme": "scheme-1", "timestamp": "", "heading": "Start here", "intro": "<p>Three intentional details that anchor every piece from the start.</p>", "next_label": ""}` |
| `goals` | [`goals`](./section.md#goals) | `goal-1` (`goal`), `goal-2` (`goal`), `goal-3` (`goal`), `goal-4` (`goal`) | `{"color_scheme": "scheme-2", "timestamp": "", "heading": "Shop by category", "intro": "<p>Start with what fits your routine. Everything else follows.</p>", "show_count": false, "next_label": ""}` |
| `range` | [`range`](./section.md#range) | — | `{"color_scheme": "scheme-2", "timestamp": "", "heading": "The range", "intro": "<p>Everything we make, laid out in one line.</p>", "collection": "", "products_to_show": 8, "show_vendor": false, "view_all": "View all", "next_label": ""}` |
| `spotlight` | [`spotlight`](./section.md#spotlight) | `title` (`title`), `price` (`price`), `variant_picker` (`variant_picker`), `buy_buttons` (`buy_buttons`), `description` (`description`), `spec_1` (`spec`), `spec_2` (`spec`), `spec_3` (`spec`) | `{"product": "", "image_position": "start", "show_detail": true, "color_scheme": "scheme-2", "timestamp": "", "heading": "In focus", "next_label": ""}` |
| `label` | [`label`](./section.md#label) | `r1` (`row`), `r2` (`row`), `r3` (`row`), `r4` (`row`), `r5` (`row`) | `{"color_scheme": "scheme-3", "timestamp": "", "heading": "Compare details", "intro": "<p>Every detail listed plainly, side by side.</p>", "serving": "Standard specification", "column_ours": "Ours", "show_other": true, "column_other": "Typical", "footnote": "<p>Example comparison values. Replace with your own product specifications.</p>", "next_label": ""}` |
| `stacks` | [`stacks`](./section.md#stacks) | `s1` (`stack`), `s2` (`stack`) | `{"color_scheme": "scheme-2", "timestamp": "", "heading": "Curated sets", "intro": "<p>Products that work together, grouped the way you use them.</p>", "show_total": true, "next_label": ""}` |
| `recover` | [`recover`](./section.md#recover) | `heading` (`heading`), `text` (`text`), `button` (`button`) | `{"height": "medium", "overlay": 15, "color_scheme": "scheme-1", "timestamp": "", "next_label": ""}` |
| `close` | [`close`](./section.md#close) | — | `{"color_scheme": "scheme-1", "timestamp": "", "heading": "Stay in touch.", "text": "<p>New releases, restocks and studio notes. Unsubscribe any time.</p>", "show_form": true}` |

---

<a id="list-collections-json"></a>
## `templates/list-collections.json`

- **Source file:** `templates/list-collections.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["banner", "ticker", "main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `banner` | [`collections-banner`](./section.md#collections-banner) | — | `{"color_scheme": "scheme-1", "eyebrow": "Browse collections", "heading": "All collections", "text": "<p>Browse curated product collections organized by category and everyday use.</p>"}` |
| `ticker` | [`ticker`](./section.md#ticker) | `item-1` (`item`), `item-2` (`item`), `item-3` (`item`), `item-4` (`item`) | `{"color_scheme": "citron", "speed": 45, "separator": "/", "show_pause": true}` |
| `main` | [`main-list-collections`](./section.md#main-list-collections) | — | `{"show_header": false, "layout": "grid", "show_view_toggle": true}` |

---

<a id="page-contact-json"></a>
## `templates/page.contact.json`

- **Source file:** `templates/page.contact.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main", "faq", "assurance"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-contact`](./section.md#main-contact) | — | `{"image_heading": "Real people behind every detail. Write to us any time."}` |
| `faq` | [`product-faq`](./section.md#product-faq) | `where` (`question`), `change` (`question`), `returns` (`question`), `which` (`question`) | `{"eyebrow": "Before you write", "heading": "Quick answers", "contact_text": "<p>Most questions are answered here. If yours is not, the form above reaches the team.</p>", "contact_label": "", "contact_link": "", "color_scheme": "scheme-1"}` |
| `assurance` | [`assurance`](./section.md#assurance) | `shipping` (`promise`), `returns` (`promise`), `checkout` (`promise`), `batch` (`promise`) | `{"label": "Before you buy", "color_scheme": "scheme-3"}` |

---

<a id="page-json"></a>
## `templates/page.json`

- **Source file:** `templates/page.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-page`](./section.md#main-page) | — | `{}` |

---

<a id="page-support-json"></a>
## `templates/page.support.json`

- **Source file:** `templates/page.support.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main", "faq"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-contact`](./section.md#main-contact) | — | `{"eyebrow": "Theme support", "image_heading": "Stuck on a setting? Tell us what you are building and we will help.", "char_limit": 1000, "show_topics": false, "show_store_email": true, "show_location": false, "show_phone": false, "show_order_number": false}` |
| `faq` | [`product-faq`](./section.md#product-faq) | `docs` (`question`), `include` (`question`), `scope` (`question`) | `{"eyebrow": "Before you write", "heading": "Quick answers", "contact_text": "<p>If your question is not answered here, the form above reaches the theme team.</p>", "contact_label": "", "contact_link": "", "color_scheme": "scheme-1"}` |

---

<a id="password-json"></a>
## `templates/password.json`

- **Source file:** `templates/password.json`
- **Layout:** `password`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-password`](./section.md#main-password) | — | `{}` |

---

<a id="product-json"></a>
## `templates/product.json`

- **Source file:** `templates/product.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["main", "assurance", "formula", "editorial", "timing", "faq", "related"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`main-product`](./section.md#main-product) | `vendor` (`vendor`), `title` (`title`), `price` (`price`), `variant_picker` (`variant_picker`), `buy_buttons` (`buy_buttons`), `pickup` (`pickup`), `description` (`description`), `nutrition` (`nutrition`), `spec_serving` (`spec`), `spec_take` (`spec`), `how_to_use` (`collapsible`), `shipping` (`collapsible`), `video_reel` (`video_reel`) | `{"media_ratio": "natural", "media_numbers": true, "enable_zoom": true, "show_sticky": true, "color_scheme": "scheme-1", "media_layout": "thumbnails", "thumbnail_position": "below", "info_style": "boxed", "corner_radius": 12}` |
| `assurance` | [`assurance`](./section.md#assurance) | `shipping` (`promise`), `returns` (`promise`), `checkout` (`promise`), `batch` (`promise`) | `{"label": "Before you buy", "color_scheme": "scheme-1"}` |
| `formula` | [`product-formula`](./section.md#product-formula) | — | `{"eyebrow": "What's inside", "heading": "Every detail, listed plainly", "intro": "<p>Every material and component listed clearly in one place.</p>", "serving": "", "rows": "", "color_scheme": "scheme-3"}` |
| `editorial` | [`product-editorial`](./section.md#product-editorial) | — | `{"height": "large", "overlay": 55, "eyebrow": "In use", "heading": "{{ product.title }}", "text": "", "color_scheme": "scheme-1"}` |
| `timing` | [`product-timing`](./section.md#product-timing) | `wake` (`moment`), `prime` (`moment`), `train` (`moment`), `refuel` (`moment`), `recover` (`moment`) | `{"eyebrow": "Your day", "heading": "Where it fits", "intro": "<p>Every product has its hour. This is where this one earns its place.</p>", "lit_label": "This one", "hide_unmatched": true, "color_scheme": "scheme-2"}` |
| `faq` | [`product-faq`](./section.md#product-faq) | `delivery` (`question`), `returns` (`question`), `change` (`question`) | `{"eyebrow": "Questions", "heading": "Asked before you", "contact_text": "<p>Something we have not covered? Ask us directly.</p>", "contact_label": "Contact us", "contact_link": "/pages/contact", "color_scheme": "scheme-1"}` |
| `related` | [`related-products`](./section.md#related-products) | — | `{"heading": "Pair it with", "limit": 4, "intent": "related", "color_scheme": "scheme-2"}` |

---

<a id="product-quick-view-json"></a>
## `templates/product.quick-view.json`

- **Source file:** `templates/product.quick-view.json`
- **Layout:** `False`
- **Render order:** `["main"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `main` | [`quick-view-product`](./section.md#quick-view-product) | — | `{"show_vendor": false, "show_description": true}` |

---

<a id="search-json"></a>
## `templates/search.json`

- **Source file:** `templates/search.json`
- **Layout:** `layout/theme.liquid (default)`
- **Render order:** `["goals", "main", "assurance"]`

| Slot ID | Section | Blocks | Configured Settings |
|---|---|---|---|
| `goals` | [`collection-goals`](./section.md#collection-goals) | `goal-1` (`goal`), `goal-2` (`goal`), `goal-3` (`goal`), `goal-4` (`goal`) | `{"color_scheme": "scheme-1", "eyebrow": "Explore", "show_count": true, "show_all": true}` |
| `main` | [`main-search`](./section.md#main-search) | — | `{}` |
| `assurance` | [`assurance`](./section.md#assurance) | `shipping` (`promise`), `returns` (`promise`), `checkout` (`promise`), `batch` (`promise`) | `{"label": "Before you buy", "color_scheme": "scheme-3"}` |
