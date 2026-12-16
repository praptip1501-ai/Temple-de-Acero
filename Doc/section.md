# Sections & Section Groups (`sections/`)

Complete specification for all **2 section groups** and **40 Liquid sections** in `sections/`.

## Table of Contents
- Section Group: [`sections/footer-group.json`](#footer-group)
- Section Group: [`sections/header-group.json`](#header-group)
- [`assurance.liquid` — Assurance strip](#assurance)
- [`close.liquid` — Newsletter close](#close)
- [`collection-goals.liquid` — Goal navigator](#collection-goals)
- [`collections-banner.liquid` — Collections banner](#collections-banner)
- [`custom-liquid.liquid` — Custom Liquid](#custom-liquid)
- [`footer.liquid` — Footer](#footer)
- [`goals.liquid` — Shop by goal](#goals)
- [`header.liquid` — Header](#header)
- [`hero.liquid` — Hero](#hero)
- [`label.liquid` — Comparison table](#label)
- [`main-404.liquid` — 404 page](#main-404)
- [`main-account.liquid` — Customer account](#main-account)
- [`main-activate-account.liquid` — Activate account](#main-activate-account)
- [`main-addresses.liquid` — Customer addresses](#main-addresses)
- [`main-article.liquid` — Article](#main-article)
- [`main-blog.liquid` — Blog](#main-blog)
- [`main-cart.liquid` — Cart](#main-cart)
- [`main-collection.liquid` — Collection](#main-collection)
- [`main-contact.liquid` — Contact form](#main-contact)
- [`main-list-collections.liquid` — Collections list](#main-list-collections)
- [`main-login.liquid` — Customer login](#main-login)
- [`main-order.liquid` — Customer order](#main-order)
- [`main-page.liquid` — Page](#main-page)
- [`main-password.liquid` — Password page](#main-password)
- [`main-product.liquid` — Product information](#main-product)
- [`main-register.liquid` — Customer registration](#main-register)
- [`main-reset-password.liquid` — Reset password](#main-reset-password)
- [`main-search.liquid` — Search results](#main-search)
- [`prime.liquid` — Sticky image story](#prime)
- [`product-editorial.liquid` — In use](#product-editorial)
- [`product-faq.liquid` — Questions](#product-faq)
- [`product-formula.liquid` — What's inside](#product-formula)
- [`product-timing.liquid` — Where it fits your day](#product-timing)
- [`quick-view-product.liquid` — Quick view](#quick-view-product)
- [`range.liquid` — Product slider](#range)
- [`recover.liquid` — Parallax image](#recover)
- [`related-products.liquid` — Related products](#related-products)
- [`spotlight.liquid` — Product spotlight](#spotlight)
- [`stacks.liquid` — Curated sets](#stacks)
- [`ticker.liquid` — Ticker](#ticker)

---

<a id="footer-group"></a>
## Section Group: `sections/footer-group.json`

- **Group type:** `footer`
- **Name:** `Footer`
- **Order:** `["footer"]`

| Slot ID | Section | Blocks | Settings |
|---|---|---|---|
| `footer` | [`footer`](#footer) | `["brand", "menu-shop", "menu-help", "newsletter"]` | `{"color_scheme": "scheme-1", "show_wordmark": true, "wordmark_text": "", "show_localization": true, "show_payment_icons": true, "show_policies": true, "hide_newsletter_on_home": true}` |

---

<a id="header-group"></a>
## Section Group: `sections/header-group.json`

- **Group type:** `header`
- **Name:** `Header`
- **Order:** `["header"]`

| Slot ID | Section | Blocks | Settings |
|---|---|---|---|
| `header` | [`header`](#header) | `["main-menu"]` | `{"logo_height": 40}` |

---

<a id="assurance"></a>
## `assurance.liquid` — Assurance strip

- **Source file:** `sections/assurance.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `4`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Assurance strip`
- **Stylesheets:** `assets/section-assurance.css`
- **Scripts:** None
- **Snippets:** None

### Overview
Assurance strip. A ruled row of the store's practical promises (shipping, returns, checkout, batch info), set like the footer of a spec sheet.
Every line is merchant-written; defaults point shoppers to real store information instead of making claims the store may not keep.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Accessible label | `text` | `Before you buy` | Read by screen readers to name this strip. |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |


### Blocks
#### Block `promise` — Promise

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `icon` | Icon | `select` | `check` | Options: `none` (None), `truck` (Delivery), `return` (Returns), `lock` (Secure), `flask` (Tested), `leaf` (Natural), `check` (Check) |
| `title` | Title | `text` | `Shipping` | — |
| `text` | Text | `richtext` | `<p>Rates and delivery times are shown at checkout.</p>` | — |


---

<a id="close"></a>
## `close.liquid` — Newsletter close

- **Source file:** `sections/close.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Newsletter close`
- **Stylesheets:** `assets/section-close.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
Newsletter close. The script ends by pointing at its own beginning: the heading names tomorrow's first chapter, so the day reads as a loop.
The form is Shopify's customer form: it creates a customer with email marketing consent (tag "newsletter"), works without JavaScript,
and announces success or errors through a polite live region tied to the field with aria-describedby.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `Stay in touch.` | — |
| `text` | Text | `richtext` | `<p>New releases, restocks and studio notes. Unsubscribe any time.</p>` | — |
| `show_form` | Show sign-up form | `checkbox` | `true` | Sign-ups are added to your customer list with email marketing consent. |


### Blocks
_No blocks defined._


---

<a id="collection-goals"></a>
## `collection-goals.liquid` — Goal navigator

- **Source file:** `sections/collection-goals.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `6`
- **Enabled on:** `{"templates": ["collection", "search", "blog"]}`
- **Presets:** `Goal navigator`
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
Goal navigator. A slim row of goal tiles above the collection, each with its time of day, so shoppers hop between
training goals. The tile for the collection being browsed lights up with an accent rule and "Now viewing".
Reads --scheme-* so the overlay and text follow the chosen color scheme. Mobile scrolls sideways with snap.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `eyebrow` | Label | `text` | `Train for` | — |
| `show_count` | Show product count | `checkbox` | `true` | — |
| `show_all` | Show all products link | `checkbox` | `true` | — |


### Blocks
#### Block `goal` — Goal

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `collection` | Collection | `collection` | — | The tile links here, uses its image unless you choose one, and lights up while shoppers browse it. |
| `image` | Image | `image_picker` | — | — |
| `title` | Title | `text` | — | Leave blank to use the collection title. |
| `timestamp` | Time of day | `text` | — | Optional, such as 06:00. |


---

<a id="collections-banner"></a>
## `collections-banner.liquid` — Collections banner

- **Source file:** `sections/collections-banner.liquid`
- **Tag:** `div` | **Class:** `section-collections-banner` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Collections banner`
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** None

### Overview
Collections banner. Opens the collections page: an eyebrow rule, the page h1 and a short intro, set on the
section's color scheme. Pair with the Ticker section below it for a moving strip of collection names.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `eyebrow` | Eyebrow | `text` | `Browse collections` | — |
| `heading` | Heading | `text` | `All collections` | — |
| `text` | Intro | `richtext` | `<p>Everything grouped by the part of the day it is built for.</p>` | — |


### Blocks
_No blocks defined._


---

<a id="custom-liquid"></a>
## `custom-liquid.liquid` — Custom Liquid

- **Source file:** `sections/custom-liquid.liquid`
- **Tag:** `section` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Custom Liquid`
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** None

### Overview
Theme Store requirement: a Custom Liquid section on every template that supports sections. It doubles as an insertion point for app snippets.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `custom_liquid` | Liquid code | `liquid` | — | Add app snippets or other Liquid code to create advanced customizations. |
| `width` | Width | `select` | `page` | Options: `page` (Page width), `full` (Full width) |
| `padding` | Vertical padding | `select` | `py-16` | Options: `py-0` (None), `py-8` (Small), `py-16` (Medium), `py-24` (Large) |


### Blocks
_No blocks defined._


---

<a id="footer"></a>
## `footer.liquid` — Footer

- **Source file:** `sections/footer.liquid`
- **Tag:** `div` | **Class:** `section-footer` | **Max blocks:** `6`
- **Enabled on:** `{"groups": ["footer"]}`
- **Presets:** `Footer`
- **Stylesheets:** `assets/section-footer.css`
- **Scripts:** `assets/s-wordmark-reveal.js`
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`localization-form`](./snippet.md#localization-form), [`social-icons`](./snippet.md#social-icons)

### Overview
Footer: the night end of the training day. Obsidian by default. A row of merchant blocks (brand with social links,
link menus, newsletter sign-up, free text) sits over the store name set as a full-width wordmark, then a ruled base
line with country and language selectors, payment icons, policy links, copyright and the platform link.
Offscreen rendering can be skipped; the intrinsic size hint reserves space until the real height is known.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `show_wordmark` | Show store name wordmark | `checkbox` | `true` | — |
| `wordmark_text` | Wordmark text | `text` | — | Also used in the copyright line. Leave blank to use the store name. |
| `hide_newsletter_on_home` | Hide newsletter sign-up on the homepage | `checkbox` | `true` | Use when the homepage already ends with its own sign-up chapter, so shoppers see one form, not two. |
| `show_localization` | Show country and language selectors | `checkbox` | `true` | Selectors appear when you sell in more than one country or language. |
| `show_payment_icons` | Show payment icons | `checkbox` | `true` | — |
| `show_policies` | Show policy links | `checkbox` | `true` | — |
| `enable_follow_on_shop` | Enable Follow on Shop | `checkbox` | `true` | — |


### Blocks
#### Block `brand` — Brand (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `logo` | Logo | `image_picker` | — | Falls back to the logo in your brand settings. |
| `logo_height` | Logo height | `range` | `48` | Range: `24`–`120` (step `4`px) |
| `text` | Text | `richtext` | `<p>Thoughtfully crafted essentials built for everyday clarity and lasting utility.</p>` | — |
| `show_social` | Show social links | `checkbox` | `true` | Add accounts in Theme settings > Social media. |

#### Block `menu` — Menu

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | — | Leave blank to use the menu name. |
| `menu` | Menu | `link_list` | `footer` | — |

#### Block `newsletter` — Newsletter sign-up (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `Notes from the studio` | — |
| `text` | Text | `richtext` | `<p>New releases, restocks and journal updates. Unsubscribe any time.</p>` | — |

#### Block `text` — Text

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | — | — |
| `text` | Text | `richtext` | `<p>Share your store hours, support details or a short note.</p>` | — |


---

<a id="goals"></a>
## `goals.liquid` — Shop by goal

- **Source file:** `sections/goals.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `6`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Shop by goal`
- **Stylesheets:** `assets/section-goals.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
Shop by goal (06:15). An editorial mosaic, not a uniform grid: the first goal leads at double size, the rest step down beside it.
Follows the script: chapter-eyebrow, page-margin text line, chapter-next. Defaults to Deep Olive, where the light arc leaves Obsidian.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `Shop by goal` | — |
| `intro` | Intro | `richtext` | `<p>Start with what you are training for. Everything else follows.</p>` | — |
| `show_count` | Show product count | `checkbox` | `false` | — |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `goal` — Goal

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `collection` | Collection | `collection` | — | The tile links here and uses its image unless you choose one below. |
| `image` | Image | `image_picker` | — | — |
| `title` | Title | `text` | `Essentials` | Leave blank to use the collection title. |
| `text` | Short description | `text` | — | — |


---

<a id="header"></a>
## `header.liquid` — Header

- **Source file:** `sections/header.liquid`
- **Tag:** `section` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `{"groups": ["header"]}`
- **Presets:** `Header`
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** `assets/s-sticky-header.js`
- **Snippets:** [`localization-form`](./snippet.md#localization-form)

### Overview
Header bar, rendered from the header section group (Theme Store requirement).
The predictive-search dialog and cart drawer stay in layout/theme.liquid: they are page-wide overlays opened by commandfor ids set here.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `logo` | Logo image | `image_picker` | — | Custom logo image for this placement. |
| `logo_height` | Logo height | `range` | `40` | Range: `20`–`100` (step `2`px) |
| `background` | Background | `color` | — | — |


### Blocks
_No blocks defined._


---

<a id="hero"></a>
## `hero.liquid` — Hero

- **Source file:** `sections/hero.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Hero`
- **Stylesheets:** `assets/section-hero.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
Chapter hero (05:30). Full-bleed image with a surface-colored scrim, an optional timestamp, blocks for heading, text and buttons, and an optional next-chapter link.
Chapters set id="chapter-{{ section.index }}" so a next-chapter link can target the section below it.
When this is the first section on the page its image is the LCP candidate: eager, high fetch priority, and its heading becomes the page h1.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Image | `image_picker` | — | — |
| `mobile_image` | Mobile image | `image_picker` | — | Optional. Shown on screens narrower than 750px. |
| `height` | Height | `select` | `large` | Options: `medium` (Medium), `large` (Large), `full` (Full screen) |
| `content_position` | Content position | `select` | `bottom-start` | Options: `bottom-start` (Bottom start), `center-start` (Middle start), `bottom-center` (Bottom center) |
| `overlay` | Overlay opacity | `range` | `70` | Range: `0`–`90` (step `10`%) |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `heading` — Heading (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `Built to stay` | — |
| `size` | Heading size | `select` | `xl` | Options: `lg` (Large), `xl` (Extra large) |

#### Block `text` — Text (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Text | `richtext` | `<p>Considered essentials designed to work cleanly from morning to night.</p>` | — |

#### Block `buttons` — Button (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label_1` | First button label | `text` | `Shop the range` | — |
| `link_1` | First button link | `url` | — | — |
| `label_2` | Second button label | `text` | `Explore collections` | — |
| `link_2` | Second button link | `url` | — | — |

#### Block `@app` — @app

_No configurable settings._


---

<a id="label"></a>
## `label.liquid` — Comparison table

- **Source file:** `sections/label.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `12`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Comparison table`
- **Stylesheets:** `assets/section-label.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next)

### Overview
Nutrition label (07:00). The day's brightest moment: Chalk. The comparison is set as a real nutrition panel (heavy rules, tabular figures)
and marked up as a data table with a caption and column headers, so it reads correctly with assistive tech.
Figures are merchant-entered rows; the footnote setting exists so stores only publish values they can verify.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `Read the label` | — |
| `intro` | Intro | `richtext` | `<p>Nothing hidden behind a proprietary blend. Every figure, per serving.</p>` | — |
| `serving` | Subheading | `text` | `Per serving (30 g)` | — |
| `column_ours` | First column heading | `text` | `Ours` | — |
| `show_other` | Show comparison column | `checkbox` | `true` | — |
| `column_other` | Second column heading | `text` | `Typical` | — |
| `footnote` | Footnote | `richtext` | `<p>Example comparison values. Replace with your own product specifications.</p>` | Only show figures you can verify. |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `row` — Row

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Attribute | `text` | `Materials` | — |
| `ours` | First column value | `text` | `Natural grain` | — |
| `other` | Second column value | `text` | `Synthetic mix` | — |
| `emphasis` | Emphasize this row | `checkbox` | `false` | — |


---

<a id="main-404"></a>
## `main-404.liquid` — 404 page

- **Source file:** `sections/main-404.liquid`
- **Tag:** `div` | **Class:** `section-main-404` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
404. "Off the programme": the page sits in Obsidian with 404 set as a poster numeral, a short recovery line, a search
field and a way back to the range. An optional image fills the right column; without one the column shows a ruled
loaded barbell making a missed lift, so the page never reads empty.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `image` | Image | `image_picker` | — | — |


### Blocks
_No blocks defined._


---

<a id="main-account"></a>
## `main-account.liquid` — Customer account

- **Source file:** `sections/main-account.liquid`
- **Tag:** `div` | **Class:** `section-main-account` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination)

### Overview
Modular section rendering Customer account.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-activate-account"></a>
## `main-activate-account.liquid` — Activate account

- **Source file:** `sections/main-activate-account.liquid`
- **Tag:** `div` | **Class:** `section-main-activate-account` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field)

### Overview
Modular section rendering Activate account.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-addresses"></a>
## `main-addresses.liquid` — Customer addresses

- **Source file:** `sections/main-addresses.liquid`
- **Tag:** `div` | **Class:** `section-main-addresses` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** `assets/customer-addresses.js`, `assets/shopify_common.js`
- **Snippets:** [`form-field`](./snippet.md#form-field), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination)

### Overview
Modular section rendering Customer addresses.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-article"></a>
## `main-article.liquid` — Article

- **Source file:** `sections/main-article.liquid`
- **Tag:** `div` | **Class:** `section-main-article` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination)

### Overview
Article. A cinematic header (first tag, title set large, date and author), a full-bleed lead image that honours its
focal point, then the body at reading width with the theme's editorial rhythm. Tags, previous and next stories and,
when the blog allows them, comments with an accessible form follow.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `show_image` | Show featured image | `checkbox` | `true` | — |
| `show_author` | Show author | `checkbox` | `true` | — |


### Blocks
_No blocks defined._


---

<a id="main-blog"></a>
## `main-blog.liquid` — Blog

- **Source file:** `sections/main-blog.liquid`
- **Tag:** `div` | **Class:** `section-main-blog` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`article-card`](./snippet.md#article-card), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination)

### Overview
Journal. The blog title set large with an optional intro, then the newest article as a wide lead story and the rest
in a grid. Tag links filter the blog (blog.tags), so readers can narrow to training, nutrition or recovery.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `eyebrow` | Eyebrow | `text` | `Journal` | — |
| `intro` | Introduction | `richtext` | — | — |
| `show_tags` | Show topic filters | `checkbox` | `true` | — |
| `feature_first` | Feature the newest story | `checkbox` | `true` | — |
| `articles_per_page` | Stories per page | `range` | `9` | Range: `3`–`24` (step `3`) |
| `show_excerpt` | Show excerpt | `checkbox` | `true` | — |
| `show_author` | Show author | `checkbox` | `false` | — |


### Blocks
_No blocks defined._


---

<a id="main-cart"></a>
## `main-cart.liquid` — Cart

- **Source file:** `sections/main-cart.liquid`
- **Tag:** `div` | **Class:** `section-main-cart` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-cart.css`
- **Scripts:** None
- **Snippets:** [`cart-discount-code`](./snippet.md#cart-discount-code), [`cart-discount-list`](./snippet.md#cart-discount-list), [`cart-line-item`](./snippet.md#cart-line-item), [`free-shipping-progress`](./snippet.md#free-shipping-progress), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`unit-price`](./snippet.md#unit-price)

### Overview
Cart page. Lines on the left; a ruled order summary on the right that holds on scroll: free-shipping progress
(only with a real threshold set in Theme settings), applied discounts, the estimated total, checkout and accelerated
checkout buttons, the tax and shipping note, a discount code field and an optional order note.
Quantity, remove, discount and note changes refresh in place through the shared s-cart element and named partials.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `show_accelerated` | Show accelerated checkout buttons | `checkbox` | `true` | — |
| `show_note` | Show order note | `checkbox` | `true` | — |


### Blocks
_No blocks defined._


---

<a id="main-collection"></a>
## `main-collection.liquid` — Collection

- **Source file:** `sections/main-collection.liquid`
- **Tag:** `div` | **Class:** `section-main-collection` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-collection.css`
- **Scripts:** `assets/section-main-collection.js`
- **Snippets:** [`filter-panel`](./snippet.md#filter-panel), [`filters`](./snippet.md#filters), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination), [`product-card-editorial`](./snippet.md#product-card-editorial)

### Overview
Collection. A spec-sheet header (eyebrow with the live product count, the title set large, the description and an
optional collection image), then the filter toolbar and an editorial product grid that shares the homepage card.
Filtering and sorting refresh in place through named partials (s-live-form);
without JavaScript the form submits normally.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `show_image` | Show collection image | `checkbox` | `true` | — |
| `show_description` | Show collection description | `checkbox` | `true` | — |
| — | **Product grid** | `header` | — | Group divider |
| `products_per_page` | Products per page | `range` | `16` | Range: `8`–`48` (step `4`) |
| `columns_desktop` | Columns on desktop | `select` | `4` | Options: `3` (3), `4` (4) |
| `show_vendor` | Show vendor | `checkbox` | `false` | — |
| `show_quick_actions` | Show quick view and add to cart on product cards | `checkbox` | `true` | — |
| — | **Filtering and sorting** | `header` | — | Group divider |
| `enable_filtering` | Enable filtering | `checkbox` | `true` | Customize filters in the Search & Discovery app. |
| `filter_style` | Desktop filter style | `select` | `sidebar` | On desktop, the sidebar opens beside the products and moves them right. Mobile always uses the slide-out panel. Options: `sidebar` (Sidebar, starts closed), `sidebar_open` (Sidebar, starts open), `drawer` (Slide-out panel) |
| `enable_sorting` | Enable sorting | `checkbox` | `true` | — |


### Blocks
_No blocks defined._


---

<a id="main-contact"></a>
## `main-contact.liquid` — Contact form

- **Source file:** `sections/main-contact.liquid`
- **Tag:** `div` | **Class:** `section-main-contact` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field), [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
Contact. Split layout: title, intro and the form on the left (fields, topic choices, full-width submit, store email
below); a tall photograph on the right with a statement and frosted info chips over its lower edge.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `eyebrow` | Eyebrow | `text` | `Contact` | — |
| `image` | Image | `image_picker` | — | — |
| `image_heading` | Image statement | `text` | `Real people behind every detail. Write to us any time.` | — |
| `char_limit` | Message character limit | `range` | `200` | Range: `50`–`1000` (step `10`) |
| `show_topics` | Show topic choices | `checkbox` | `true` | — |
| `show_store_email` | Show store email | `checkbox` | `true` | — |
| `show_location` | Show store location | `checkbox` | `true` | — |
| `show_phone` | Show phone field | `checkbox` | `true` | — |
| `show_order_number` | Show order number field | `checkbox` | `true` | — |


### Blocks
#### Block `detail` — Contact detail

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `Email` | — |
| `value` | Detail | `richtext` | `<p>Add your support email</p>` | — |


---

<a id="main-list-collections"></a>
## `main-list-collections.liquid` — Collections list

- **Source file:** `sections/main-list-collections.liquid`
- **Tag:** `div` | **Class:** `section-main-list-collections` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** `assets/s-collection-views.js`
- **Snippets:** [`listing-pagination`](./snippet.md#listing-pagination), [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
All collections. One list of collection cards (number, image, title, product count) that restyles into three
views: "grid" (image-led tiles), "list" (ruled index rows with a thumbnail) and "large" (wide editorial cards).
The merchant picks the default view; with the switcher on, shoppers can change it and their choice is remembered
on their device (s-collection-views.js). Paginated, so stores with more than 50 collections still reach all of them.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `show_header` | Show page heading | `checkbox` | `true` | Turn off when a banner section sits above this list. |
| `layout` | Default view | `select` | `index` | Options: `index` (List), `grid` (Grid), `large` (Large) |
| `show_view_toggle` | Let shoppers switch views | `checkbox` | `true` | Shows Grid, List and Large buttons. A shopper's choice is remembered on their device. |
| `per_page` | Collections per page | `range` | `12` | Range: `6`–`48` (step `6`) |


### Blocks
_No blocks defined._


---

<a id="main-login"></a>
## `main-login.liquid` — Customer login

- **Source file:** `sections/main-login.liquid`
- **Tag:** `div` | **Class:** `section-main-login` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field), [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
Modular section rendering Customer login.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-order"></a>
## `main-order.liquid` — Customer order

- **Source file:** `sections/main-order.liquid`
- **Tag:** `div` | **Class:** `section-main-order` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`unit-price`](./snippet.md#unit-price)

### Overview
Modular section rendering Customer order.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-page"></a>
## `main-page.liquid` — Page

- **Source file:** `sections/main-page.liquid`
- **Tag:** `div` | **Class:** `section-main-page` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** None

### Overview
Page. Eyebrow, the page title set large and the content at reading width, offset on the 12-column grid so long policy
or about pages still read like the rest of the theme.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `eyebrow` | Eyebrow | `text` | — | — |
| `width` | Content width | `select` | `narrow` | Options: `narrow` (Reading width), `wide` (Full width) |


### Blocks
_No blocks defined._


---

<a id="main-password"></a>
## `main-password.liquid` — Password page

- **Source file:** `sections/main-password.liquid`
- **Tag:** `div` | **Class:** `section-main-password` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** `assets/s-dialog.js`
- **Snippets:** None

### Overview
Password page. "Before dawn": the store's logo, the password message set large, a visible email sign-up (tagged
newsletter) and a quiet "Enter with password" control that opens the native storefront password form in a dialog.
An optional image fills the left half on large screens; without one the page is a single Obsidian column.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `logo` | Logo | `image_picker` | — | — |
| `logo_height` | Logo height | `range` | `40` | Range: `24`–`96` (step `4`px) |
| `image` | Image | `image_picker` | — | Shown beside the message on large screens. Falls back to your brand cover image. |


### Blocks
_No blocks defined._


---

<a id="main-product"></a>
## `main-product.liquid` — Product information

- **Source file:** `sections/main-product.liquid`
- **Tag:** `section` | **Class:** `section-main-product` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-product.css`
- **Scripts:** `assets/s-product-form.js`, `assets/section-main-product.js`
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`pdp-add-button`](./snippet.md#pdp-add-button), [`pdp-collapsible`](./snippet.md#pdp-collapsible), [`pdp-gift-recipient`](./snippet.md#pdp-gift-recipient), [`pdp-media-item`](./snippet.md#pdp-media-item), [`pdp-pickup`](./snippet.md#pdp-pickup), [`pdp-selling-plans`](./snippet.md#pdp-selling-plans), [`pdp-variant-picker`](./snippet.md#pdp-variant-picker), [`pdp-zoom`](./snippet.md#pdp-zoom), [`placeholder-texture`](./snippet.md#placeholder-texture), [`unit-price`](./snippet.md#unit-price)

### Overview
Main product (product page). The Temple de Acero spec sheet: numbered media plates (lead plate spans the gallery) beside a sticky data column
ruled with hairlines. Every element is a block so merchants can reorder, remove or repeat them; apps and Custom Liquid sit between them.

Commerce contract (Theme Store product page requirements):
- The first available variant loads; ?variant= selects one. Options render as separate pickers with swatch support (blocks/variant-picker).
- Variant change: section-main-product.js re-renders this section through the Section Rendering API and swaps every [data-pdp-swap] region
(price with compare-at and unit price, picker availability, add to cart state, pickup availability, sticky bar), updates every
input[name="id"] (main form and the Shop Pay Installments form), moves the variant's media to the lead plate, and updates ?variant=.
- <s-product-form> (starter) adds to cart on-page and opens the cart drawer; without JavaScript the native form posts to /cart/add.
- Gift card products get the recipient form (email, name, message, send on) using form.email, form.name, form.message and form.send_on.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `media_layout` | Gallery layout | `select` | `thumbnails` | Options: `thumbnails` (Slider with thumbnails), `grid` (Stacked grid) |
| `thumbnail_position` | Thumbnail position | `select` | `below` | Applies to the slider with thumbnails layout. On mobile, thumbnails always sit below. Options: `below` (Below the image), `left` (Left of the image) |
| `info_style` | Product information style | `select` | `plain` | Options: `plain` (Plain), `boxed` (Boxed) |
| `corner_radius` | Corner radius | `range` | `0` | Rounds the images, thumbnails, variant cards, videos and boxed product information. Range: `0`–`24` (step `2`px) |
| `media_ratio` | Media ratio | `select` | `natural` | Options: `natural` (Natural (no cropping)), `portrait` (Portrait (4:5)), `square` (Square) |
| `media_numbers` | Show media numbers | `checkbox` | `true` | — |
| `enable_zoom` | Enable image zoom | `checkbox` | `true` | — |
| `show_sticky` | Show sticky add to cart bar | `checkbox` | `true` | — |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |


### Blocks
#### Block `@app` — @app

_No configurable settings._

#### Block `vendor` — Vendor (limit: `1`)

_No configurable settings._

#### Block `title` — Title (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `show_type` | Show product type above the title | `checkbox` | `true` | — |

#### Block `price` — Price (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `show_tax` | Show tax note | `checkbox` | `true` | — |
| `show_installments` | Show Shop Pay Installments | `checkbox` | `true` | — |

#### Block `variant_picker` — Variant picker (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `picker_style` | Style | `select` | `swatch` | Options: `swatch` (Swatches), `cards` (Photo cards), `buttons` (Buttons), `dropdown` (Dropdown) |

#### Block `buy_buttons` — Buy buttons (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `show_quantity` | Show quantity selector | `checkbox` | `true` | — |
| `show_dynamic_checkout` | Show dynamic checkout buttons | `checkbox` | `true` | — |
| `show_gift_card_recipient` | Show gift card recipient form | `checkbox` | `true` | Lets customers send gift card products to someone else on a chosen date. |

#### Block `pickup` — Pickup availability (limit: `1`)

_No configurable settings._

#### Block `description` — Description (limit: `1`)

_No configurable settings._

#### Block `nutrition` — Facts panel

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `Product facts` | — |
| `serving` | Table note | `text` | `Per unit` | — |
| `rows` | Rows | `richtext` | `<p>*Material \| Cotton & Alloy</p><p>Weight \| 240 g</p><p>Finish \| Matte</p><p>Origin \| Crafted in small runs</p>` | One row per line as Label \| Value, for nutrition facts, care details or specs. Start a line with * to emphasize it. Connect a metafield for per-product values. |
| `footnote` | Footnote | `richtext` | `<p>Example values. Replace them with your product's verified information.</p>` | — |

#### Block `spec` — Specification row

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `Dimensions` | — |
| `value` | Value | `text` | `Standard fit` | — |

#### Block `collapsible` — Collapsible row

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `How to use` | — |
| `content` | Content | `richtext` | — | — |
| `page` | Page content | `page` | — | — |
| `policy` | Store policy | `select` | `none` | Shows a summary of the policy with a link to it. The row hides when it has no content and the policy is empty. Options: `none` (None), `shipping` (Shipping policy), `refund` (Refund policy), `shipping_refund` (Shipping and refund policies) |
| `open` | Open by default | `checkbox` | `false` | — |
| `placement` | Placement | `select` | `info` | Under the gallery shows on desktop below the media; on mobile it follows the product information. Options: `info` (Product information column), `media` (Under the gallery) |

#### Block `text` — Text

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Text | `richtext` | — | — |

#### Block `video_reel` — Video reel

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `See it in use` | — |
| `text` | Text | `richtext` | `<p>Real customers, real routines.</p>` | — |
| — | **Videos** | `header` | — | Group divider |
| `video_1` | Video 1 | `video` | — | — |
| `video_2` | Video 2 | `video` | — | — |
| `video_3` | Video 3 | `video` | — | — |
| `video_4` | Video 4 | `video` | — | — |
| `video_5` | Video 5 | `video` | — | — |
| `video_6` | Video 6 | `video` | — | — |

#### Block `custom_liquid` — Custom Liquid

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `custom_liquid` | Liquid code | `liquid` | — | Add app snippets or other Liquid code. |


---

<a id="main-register"></a>
## `main-register.liquid` — Customer registration

- **Source file:** `sections/main-register.liquid`
- **Tag:** `div` | **Class:** `section-main-register` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field), [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
Modular section rendering Customer registration.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-reset-password"></a>
## `main-reset-password.liquid` — Reset password

- **Source file:** `sections/main-reset-password.liquid`
- **Tag:** `div` | **Class:** `section-main-reset-password` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-blog.css`
- **Scripts:** None
- **Snippets:** [`form-field`](./snippet.md#form-field)

### Overview
Modular section rendering Reset password.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
_No blocks defined._


---

<a id="main-search"></a>
## `main-search.liquid` — Search results

- **Source file:** `sections/main-search.liquid`
- **Tag:** `div` | **Class:** `section-main-search` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** —
- **Stylesheets:** `assets/section-main-collection.css`
- **Scripts:** `assets/section-main-collection.js`
- **Snippets:** [`filter-panel`](./snippet.md#filter-panel), [`filters`](./snippet.md#filters), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`listing-pagination`](./snippet.md#listing-pagination), [`product-card-editorial`](./snippet.md#product-card-editorial)

### Overview
Search. The query field is the headline: a large underlined input on the page's colour scheme. Products return as
editorial cards (sold out and sale markers only when true); articles, pages and collections return as ruled text rows,
so the grid stays about the range. Filtering, sorting and typing refresh in place through named partials.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |
| `results_per_page` | Results per page | `range` | `16` | Range: `8`–`48` (step `4`) |
| `show_vendor` | Show vendor | `checkbox` | `false` | — |
| `show_quick_actions` | Show quick view and add to cart on product cards | `checkbox` | `true` | — |
| `enable_filtering` | Enable filtering | `checkbox` | `true` | Customize filters in the Search & Discovery app. |
| `filter_style` | Desktop filter style | `select` | `sidebar` | On desktop, the sidebar opens beside the products and moves them right. Mobile always uses the slide-out panel. Options: `sidebar` (Sidebar, starts closed), `sidebar_open` (Sidebar, starts open), `drawer` (Slide-out panel) |
| `enable_sorting` | Enable sorting | `checkbox` | `true` | — |


### Blocks
_No blocks defined._


---

<a id="prime"></a>
## `prime.liquid` — Sticky image story

- **Source file:** `sections/prime.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `6`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Sticky image story`
- **Stylesheets:** `assets/section-prime.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
Sticky image story (06:00 Prime). On desktop the image holds still in one column while the steps scroll past in the other; on mobile the image sits on top.
Steps with their own image swap the photo while hovered (desktop), with a slow cross-fade and settle.
Steps fade in with a scroll-driven animation where the browser supports it; otherwise, and under reduced motion or motion off, they are simply visible.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Image | `image_picker` | — | — |
| `image_position` | Image position | `select` | `end` | Options: `start` (Start), `end` (End) |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `Prime` | — |
| `intro` | Intro | `richtext` | `<p>The first thirty minutes set the tone for the day.</p>` | — |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `step` — Step

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `01` | — |
| `heading` | Heading | `text` | `Design` | — |
| `text` | Text | `richtext` | `<p>Clean proportions and purposeful construction built for daily use.</p>` | — |
| `image` | Image on hover | `image_picker` | — | Replaces the section image while this step is hovered on desktop. |

#### Block `button` — Button (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `Shop the collection` | — |
| `link` | Link | `url` | — | — |


---

<a id="product-editorial"></a>
## `product-editorial.liquid` — In use

- **Source file:** `sections/product-editorial.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `{"templates": ["product"]}`
- **Presets:** `In use`
- **Stylesheets:** `assets/section-product-editorial.css`
- **Scripts:** None
- **Snippets:** None

### Overview
In use. One full-bleed photograph with a short caption, the cinematic pause between the facts.
Uses the chosen image (connect it to a product image field for per-product photography); otherwise the product's last image when it has three or more.
Renders nothing when there is no image, so a product without photography never shows an empty frame.
The image drifts slightly with scroll (CSS scroll-driven); off when motion is reduced or animations are turned off.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Image | `image_picker` | — | Connect to a product image field for a different photo on each product. When empty, the product's last image is used if it has three or more. |
| `height` | Height | `select` | `large` | Options: `medium` (Medium), `large` (Large), `full` (Full screen) |
| `overlay` | Overlay strength | `range` | `55` | Range: `0`–`90` (step `5`%) |
| `eyebrow` | Eyebrow | `text` | `In use` | — |
| `heading` | Heading | `text` | `Made for the hours that count` | — |
| `text` | Text | `richtext` | `<p>Tell the story of the product in use: where it lives, when it gets used, why it earns its place.</p>` | — |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | Sets the overlay and text colours. |


### Blocks
_No blocks defined._


---

<a id="product-faq"></a>
## `product-faq.liquid` — Questions

- **Source file:** `sections/product-faq.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `12`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Questions`
- **Stylesheets:** `assets/section-product-faq.css`
- **Scripts:** None
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow)

### Overview
Questions. A two-column FAQ: heading and an optional contact line hold on the left, answers open on the right.
Native details/summary, so it works without JavaScript and is keyboard and screen-reader friendly by default.
Answers can be connected to product metafields. Rows without both a question and an answer are skipped.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `eyebrow` | Eyebrow | `text` | `Questions` | — |
| `heading` | Heading | `text` | `Asked before you` | — |
| `contact_text` | Contact text | `richtext` | `<p>Something we have not covered? Ask us directly.</p>` | — |
| `contact_label` | Contact link label | `text` | `Contact us` | — |
| `contact_link` | Contact link | `url` | — | — |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |


### Blocks
#### Block `question` — Question

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `question` | Question | `text` | `Write a question shoppers ask` | — |
| `answer` | Answer | `richtext` | `<p>Answer it plainly, in a sentence or two.</p>` | — |
| `open` | Open by default | `checkbox` | `false` | — |


---

<a id="product-formula"></a>
## `product-formula.liquid` — What's inside

- **Source file:** `sections/product-formula.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `12`
- **Enabled on:** `{"templates": ["product"]}`
- **Presets:** `What's inside`
- **Stylesheets:** `assets/section-product-formula.css`
- **Scripts:** None
- **Snippets:** [`formula-row`](./snippet.md#formula-row)

### Overview
What's inside. The formula as a numbered sheet: each ingredient on its own rule, dose set large in tabular figures, purpose in one plain line.
Chalk by default so it reads as the bright, factual page of the product story.
Rows come from the "Ingredient rows" setting (one per line: Name | Dose | Purpose), which can be connected to a product's multi-line
text metafield so one template serves every product; blocks are used when that setting is empty. Renders nothing without rows.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `eyebrow` | Eyebrow | `text` | `What's inside` | — |
| `heading` | Heading | `text` | `Every detail, listed plainly` | Leave empty to use the product title. |
| `intro` | Introduction | `richtext` | `<p>What it's made of, how much of each, and why it's there.</p>` | — |
| `serving` | Table note | `text` | — | For example: Per serving (10 g), or Sizes in cm. |
| `rows` | Rows | `richtext` | — | One item per line: Name \| Value \| Note, such as an ingredient and its dose or a material and its share. Connect to a product field so each product shows its own details. When empty, the item blocks are used. |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-3` | — |


### Blocks
#### Block `ingredient` — Item

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `name` | Name | `text` | `Material or ingredient` | — |
| `dose` | Value | `text` | `80%` | — |
| `purpose` | Note | `text` | `What it is and why it's there, in one line.` | — |


---

<a id="product-timing"></a>
## `product-timing.liquid` — Where it fits your day

- **Source file:** `sections/product-timing.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `6`
- **Enabled on:** `{"templates": ["product"]}`
- **Presets:** `Where it fits your day`
- **Stylesheets:** `assets/section-product-timing.css`
- **Scripts:** None
- **Snippets:** None

### Overview
Where it fits your day. The homepage's training-day script, retold for one product: a ruled timeline of moments
with the product's moment lit in the accent colour. A moment lights up when its "Highlight" box is ticked or when the product
carries one of the moment's tags, so one template places every product correctly. Optionally hidden when nothing matches.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `eyebrow` | Eyebrow | `text` | `Your day` | — |
| `heading` | Heading | `text` | `Where it fits` | — |
| `intro` | Introduction | `richtext` | `<p>Every product has its moment. Here's where this one belongs.</p>` | — |
| `lit_label` | Highlight label | `text` | `This one` | — |
| `hide_unmatched` | Hide when no moment matches | `checkbox` | `true` | Hides the section on products that match no moment by tag or highlight. |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |


### Blocks
#### Block `moment` — Moment

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `time` | Time | `text` | `07:00` | — |
| `title` | Title | `text` | `Morning` | — |
| `text` | Text | `text` | `To start the day right.` | — |
| `tags` | Product tags or types | `text` | — | Comma-separated. The moment is highlighted on products with any of these tags, or with one of these product types. |
| `highlight` | Always highlight | `checkbox` | `false` | — |


---

<a id="quick-view-product"></a>
## `quick-view-product.liquid` — Quick view

- **Source file:** `sections/quick-view-product.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `{"templates": ["product"]}`
- **Presets:** —
- **Stylesheets:** `assets/styles.min.css`
- **Scripts:** None
- **Snippets:** [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`pdp-add-button`](./snippet.md#pdp-add-button), [`placeholder-texture`](./snippet.md#placeholder-texture), [`unit-price`](./snippet.md#unit-price)

### Overview
Quick view content. Rendered by templates/product.quick-view.json (no layout) and fetched by <s-quick-add-modal>,
which injects the [data-quick-add-source] region. Changing the variant select refetches this view with ?variant=,
so image, price and availability always come from the server.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `show_vendor` | Show vendor | `checkbox` | `false` | — |
| `show_description` | Show short description | `checkbox` | `true` | — |


### Blocks
_No blocks defined._


---

<a id="range"></a>
## `range.liquid` — Product slider

- **Source file:** `sections/range.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Product slider`
- **Stylesheets:** `assets/section-range.css`
- **Scripts:** `assets/section-range.js`
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`icon-line-arrow`](./snippet.md#icon-line-arrow), [`product-card-editorial`](./snippet.md#product-card-editorial)

### Overview
The range (06:30). A product slider that starts on the page margin and runs off the end edge, continuing the Deep Olive morning from Shop by goal.
No autoplay: visitors move it with the arrows, swipe, trackpad or keyboard, so no pause control is needed.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `The range` | — |
| `intro` | Intro | `richtext` | — | — |
| `collection` | Collection | `collection` | — | Shows this collection in its own order. Avoid featuring the same products in the Spotlight section. |
| `products_to_show` | Products to show | `range` | `8` | Range: `4`–`16` (step `1`) |
| `show_vendor` | Show vendor | `checkbox` | `false` | — |
| `show_quick_actions` | Show quick view and add to cart on product cards | `checkbox` | `true` | — |
| `view_all` | View all link label | `text` | `View all` | — |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
_No blocks defined._


---

<a id="recover"></a>
## `recover.liquid` — Parallax image

- **Source file:** `sections/recover.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Parallax image`
- **Stylesheets:** `assets/section-recover.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`placeholder-texture`](./snippet.md#placeholder-texture)

### Overview
Parallax image (21:00 Recover). Night falls: a full-bleed image drifts slower than the page using a CSS scroll-driven animation (no JavaScript, no scroll listeners).
A Citron horizon line under the heading answers the ticker's horizon line from the morning, so the day visibly sets.
The parallax is off when the visitor prefers reduced motion or the theme's animation setting is off; the image then sits still.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Image | `image_picker` | — | — |
| `height` | Height | `select` | `large` | Options: `medium` (Medium), `large` (Large), `full` (Full screen) |
| `overlay` | Overlay opacity | `range` | `35` | Range: `0`–`80` (step `5`%) |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-1` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `heading` — Heading (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `Built to last` | — |

#### Block `text` — Text (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Text | `richtext` | `<p>Made with enduring materials that earn their keep over years of use.</p>` | — |

#### Block `button` — Button (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `Explore all` | — |
| `link` | Link | `url` | — | — |


---

<a id="related-products"></a>
## `related-products.liquid` — Related products

- **Source file:** `sections/related-products.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `{"templates": ["product"]}`
- **Presets:** `Related products`
- **Stylesheets:** `assets/section-related-products.css`
- **Scripts:** `assets/section-related-products.js`
- **Snippets:** [`product-card-editorial`](./snippet.md#product-card-editorial)

### Overview
Related products ("Pair it with"). Shopify product recommendations load through the Section Rendering API once the section nears the viewport,
so the product page's first render stays light. Uses the shared editorial product card with the quick view and add to cart buttons, like the homepage sliders.
Renders nothing when there are no recommendations, so the page never shows an empty shelf.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `heading` | Heading | `text` | `Pair it with` | — |
| `limit` | Products to show | `range` | `4` | Range: `2`–`8` (step `1`) |
| `show_quick_actions` | Show quick view and add to cart on product cards | `checkbox` | `true` | — |
| `intent` | Recommendation type | `select` | `related` | Recommendations are generated from your orders and product details. Complementary products can be set in the Search & Discovery app. Options: `related` (Related), `complementary` (Complementary) |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |


### Blocks
_No blocks defined._


---

<a id="spotlight"></a>
## `spotlight.liquid` — Product spotlight

- **Source file:** `sections/spotlight.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `unlimited`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Product spotlight`
- **Stylesheets:** `assets/section-spotlight.css`
- **Scripts:** `assets/s-product-form.js`, `assets/section-spotlight.js`
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`pdp-selling-plans`](./snippet.md#pdp-selling-plans), [`placeholder-texture`](./snippet.md#placeholder-texture), [`unit-price`](./snippet.md#unit-price)

### Overview
Product spotlight (06:40). A featured product presented as a specimen sheet: a large image with a second-image detail inset that breaks its frame,
and a data-sheet column where every element is a block (title, price, variant picker, buy buttons, description, spec rows, text, Custom Liquid, apps).
Theme Store: featured product sections must accept @app blocks; Custom Liquid blocks sit wherever an app could.
The form is a native product form: it adds to cart without JavaScript; section-spotlight.js only keeps price and availability in step with the chosen variant.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `product` | Product | `product` | — | — |
| `image_position` | Image position | `select` | `start` | Options: `start` (Start), `end` (End) |
| `show_detail` | Show second image as a detail inset | `checkbox` | `true` | — |
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Eyebrow heading | `text` | `In focus` | — |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `title` — Product title (limit: `1`)

_No configurable settings._

#### Block `price` — Price (limit: `1`)

_No configurable settings._

#### Block `variant_picker` — Variant picker (limit: `1`)

_No configurable settings._

#### Block `buy_buttons` — Buy buttons (limit: `1`)

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `show_dynamic_checkout` | Show dynamic checkout buttons | `checkbox` | `true` | — |

#### Block `description` — Description (limit: `1`)

_No configurable settings._

#### Block `spec` — Specification row

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `label` | Label | `text` | `Dimensions` | — |
| `value` | Value | `text` | `Standard fit` | — |

#### Block `text` — Text

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Text | `richtext` | — | — |

#### Block `custom_liquid` — Custom Liquid

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `custom_liquid` | Liquid code | `liquid` | — | Add app snippets or other Liquid code. |

#### Block `@app` — @app

_No configurable settings._


---

<a id="stacks"></a>
## `stacks.liquid` — Curated sets

- **Source file:** `sections/stacks.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `4`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Curated sets`
- **Stylesheets:** `assets/section-stacks.css`
- **Scripts:** None
- **Snippets:** [`chapter-eyebrow`](./snippet.md#chapter-eyebrow), [`chapter-next`](./snippet.md#chapter-next), [`product-card-editorial`](./snippet.md#product-card-editorial)

### Overview
Product stacks (07:45). Each stack is written as an equation: up to three product cards joined by "+", ending in "= Together" with the combined price.
The combined price is the plain sum of each product's current price; it never implies a discount the store does not offer.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `color_scheme` | `scheme-2` | — |
| `timestamp` | Timestamp | `text` | — | Optional label or index, such as 01 or AM. |
| `heading` | Heading | `text` | `Stacks` | — |
| `intro` | Intro | `richtext` | `<p>Products that work together, grouped the way you would use them.</p>` | — |
| `show_total` | Show combined price | `checkbox` | `true` | — |
| `next_label` | Next chapter link | `text` | — | Links to the section below. Leave blank to hide. |


### Blocks
#### Block `stack` — Stack

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `title` | Title | `text` | `The essentials set` | — |
| `text` | Description | `text` | — | — |
| `products` | Products | `product_list` | — | Pick up to 3 products. |


---

<a id="ticker"></a>
## `ticker.liquid` — Ticker

- **Source file:** `sections/ticker.liquid`
- **Tag:** `div` | **Class:** `—` | **Max blocks:** `8`
- **Enabled on:** `"All templates (excluding section groups)"`
- **Presets:** `Ticker`
- **Stylesheets:** `assets/section-ticker.css`
- **Scripts:** `assets/section-ticker.js`
- **Snippets:** None

### Overview
Ticker chapter. A slow marquee of short lines with a visible pause control (WCAG 2.2.2: motion longer than 5s must be pausable).
It also pauses on hover and keyboard focus, and sits still under reduced motion or when the theme's motion setting is off.
The second copy exists only to close the loop visually, so it is hidden from assistive tech and its links leave the tab order.

### Section Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_scheme` | Color scheme | `select` | `horizon` | Options: `horizon` (Horizon line), `citron` (Citron), `olive` (Deep olive) |
| `speed` | Loop duration | `range` | `60` | Seconds for one full loop. Higher is slower. Range: `20`–`120` (step `5`s) |
| `separator` | Separator | `text` | `/` | — |
| `show_pause` | Show pause button | `checkbox` | `true` | Keep this on: anything that moves for more than five seconds needs a pause control to meet accessibility guidelines. |


### Blocks
#### Block `item` — Item

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Text | `text` | `Featured collection` | — |
| `link` | Link | `url` | — | — |
