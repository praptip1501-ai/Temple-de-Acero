# Theme Blocks (`blocks/`)

Complete specification for all **22 reusable theme blocks** in `blocks/`.

## Table of Contents
- [`basic-menu.liquid` — Basic menu](#basic-menu)
- [`button.liquid` — Button](#button)
- [`card.liquid` — Card](#card)
- [`container.liquid` — Container](#container)
- [`featured-collection.liquid` — Featured collection](#featured-collection)
- [`footer.liquid` — Footer](#footer)
- [`gift-card.liquid` — Gift card](#gift-card)
- [`header.liquid` — Header](#header)
- [`heading.liquid` — Heading](#heading)
- [`image.liquid` — Image](#image)
- [`link.liquid` — Link](#link)
- [`logo.liquid` — Logo](#logo)
- [`main-menu.liquid` — Main menu](#main-menu)
- [`overline.liquid` — Overline](#overline)
- [`pagination.liquid` — Pagination](#pagination)
- [`predictive-search.liquid` — Predictive search](#predictive-search)
- [`price.liquid` — Price](#price)
- [`quantity-selector.liquid` — Quantity selector](#quantity-selector)
- [`richtext.liquid` — Rich text](#richtext)
- [`text.liquid` — Text](#text)
- [`variant-picker.liquid` — Variant picker](#variant-picker)
- [`video.liquid` — Video](#video)

---

<a id="basic-menu"></a>
## `basic-menu.liquid` — Basic menu

- **Source file:** `blocks/basic-menu.liquid`

### Overview
Renders a straightforward link list without primary-navigation dropdown or
mobile-drawer behavior. Links stack vertically below `md` and become a
horizontal wrapping row at larger widths. The first 5 links are shown. When
no menu is selected, the standard `footer` link list is used automatically.
Optional body content renders above the link list.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[aria_label]` | Accessible navigation label. Defaults to the translated quick-links label. |
| `string` | `[class]` | Additional CSS classes applied to the root `<nav>` element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root `<nav>` element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `menu` | Menu | `link_list` | `footer` | Pick which navigation menu to display. |


### Usage Example
```liquid
{% block 'basic-menu' %}{% endblock %}
```


---

<a id="button"></a>
## `button.liquid` — Button

- **Source file:** `blocks/button.liquid`

### Overview
Renders a standalone button or link element. Renders an `<a>` tag when the
`url` setting is set, otherwise a `<button>` element. Body content is composed
via `{{ content }}`.

`variant` and `url` are schema settings. Call sites override them using bare
kwargs (`variant:`, `url:`); the dotted `block.settings.*` form fails
`validate:block-settings`. `variant` controls
color/treatment only and takes 'button-primary', 'button-secondary',
'button-outline', 'button-ghost', 'button-surface', or 'custom', defaulting to
'button-primary'. `class` controls size and shape. A `url` set on a command
or form button (submit, reset, or named) is ignored, so those call sites always
render `<button>`.

The Link control is also hidden in the editor on those call sites.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional classes (sizing, shape, positioning, width, etc.). Default: 'rounded-button'. Pass e.g. 'px-4 h-11 text-sm' here to override sizing. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element |
| `string` | `[type]` | HTML button type attribute (button/submit/reset). Default: 'button'. |
| `boolean` | `[disabled]` | Disabled state. Renders aria-disabled="true" (not native disabled) so the button remains focusable and selectable in the theme editor. Use type="button" on submit buttons when disabled to prevent keyboard form submission. Default: false. |
| `string` | `[commandfor]` | Invoker Commands target element id |
| `string` | `[command]` | Invoker Commands command name |
| `string` | `[name]` | Form button name attribute |
| `string` | `[value]` | Form button value attribute |
| `boolean` | `[autofocus]` | When true, adds the autofocus attribute to the button. Default: false. |
| `boolean` | `[inert]` | Ignore and hide the Link setting on a call site that carries none of the command or form signals. Does not emit the HTML inert attribute. Default: false. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `variant` | Style | `select` | `button-primary` | Options: `button-primary` (Primary), `button-secondary` (Secondary), `button-outline` (Outline), `button-ghost` (Plain), `custom` (Custom) |
| `background_color` | Color | `color` | — | — |
| `url` | Link | `url` | — | — |


### Usage Example
```liquid
{% block 'button', type: 'submit' %}Add to cart{% endblock %}

  {% block 'button', type: 'submit', class: 'rounded-button w-full' %}Add to cart{% endblock %}

  {% block 'button', url: routes.all_products_collection_url, variant: 'button-surface' %}Browse products{% endblock %}

  {%- capture search_attrs -%}aria-label="{{ 'general.search' | t }}"{%- endcapture -%}
  {% block 'button', variant: 'button-ghost', class: 'size-touch-target rounded hover:bg-transparent hover:opacity-70', attributes: search_attrs %}
    <span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-search.svg' | inline_asset_content -}}</span>
  {% endblock %}
```


---

<a id="card"></a>
## `card.liquid` — Card

- **Source file:** `blocks/card.liquid`

### Overview
Resource-agnostic card shell. The caller owns media, text, price, placeholders,
overlay layout and analytics; this block never selects or derives a resource.
The body renders in caller scope before the shell's settings are available.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[url]` | Whole-card destination. Omit for a non-linked card; no root-route fallback is added. |
| `string` | `[aria_label]` | Raw accessible article/link label, escaped here. Required when url is supplied. |
| `string` | `[link_mode]` | 'content' (default): the body supplies one named keyboard-accessible link to url and the shell adds a pointer-only link. 'card': the shell supplies the named keyboard-accessible link; do not add a duplicate body link. |
| `string` | `[class]` | Additional classes on the article; overlay callers add overflow-hidden. |
| `string` | `[attributes]` | Additional HTML attributes on the article. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `background_color` | Color | `color_background` | — | — |
| `border_radius` | Corner radius | `select` | `rounded-none` | Options: `rounded-none` (None), `rounded-card` (Default), `rounded-md` (Rounded), `rounded-[16px]` (Large) |
| `alignment` | Alignment | `select` | `text-start` | Options: `text-start` (Left), `text-center` (Center), `text-end` (Right) |


### Usage Example
```liquid
Media link with independently editable content
  {% block 'card', block.name: 't:blocks.product_card', url: product.url, aria_label: product.title, border_radius: 'rounded-card' %}
    <a href="{{ product.url | escape }}" class="relative block overflow-hidden rounded-[inherit]" aria-label="{{ product.title | escape }}">
      {% block 'image', fallback_image: product.featured_image, aspect_ratio: 'aspect-square', alt: product.title, attributes: 'loading="lazy"' %}{% endblock %}
    </a>
    <div class="flex flex-col gap-0.5">
      {% block 'text', tag: 'h3' %}{{ product.title | escape }}{% endblock %}
      {% block 'price', price: product.price, class: 'self-start group-[.text-center]/card:self-center group-[.text-end]/card:self-end' %}{% endblock %}
    </div>
  {% endblock %}

Overlay composition with one accessible whole-card link
  {% block 'card', block.name: 't:blocks.collection_card', url: collection.url, aria_label: collection.title, link_mode: 'card', class: 'overflow-hidden', border_radius: 'rounded-card' %}
    <div class="relative overflow-hidden">
      {% block 'image', fallback_image: collection.image, alt: collection.title, attributes: 'loading="lazy"', placeholder_kind: 'collection' %}{% endblock %}
    </div>
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-interactive/90 to-transparent"></div>
    <div class="absolute inset-x-0 bottom-0 p-4 text-interactive-text">
      {% block 'text', tag: 'h3' %}{{ collection.title | escape }}{% endblock %}
    </div>
  {% endblock %}

Imageless card; independent actions belong outside links, above the stretched link
  {% block 'card', block.name: 't:blocks.article_card', url: article.url, aria_label: article.title, link_mode: 'card' %}
    {% block 'text', tag: 'h3' %}{{ article.title | escape }}{% endblock %}
  {% endblock %}
```


---

<a id="container"></a>
## `container.liquid` — Container

- **Source file:** `blocks/container.liquid`

### Overview
Wraps page-region content in a configurable HTML element. The storefront
shell uses dedicated `header` and `footer` blocks instead. Pass layout
constraints and spacing via class. Fill defaults to Automatic: it infers
Image when the resolved image source exists and Color otherwise. Color
suppresses the background image. Switching Fill
never clears retained color or image settings; Image keeps the color underlay.
Callers can pass the image through `background_image:`.
Content between {% block 'container' %}...{% endblock %} tags is rendered via
`content`.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Tailwind utilities other than vertical padding; the padding setting owns `py-*`, `pt-*`, and `pb-*`. |
| `string` | `[tag]` | HTML element for the wrapper. Default: 'section'. |
| `string` | `[background_image_loading]` | Loading behavior for the background image. Default: 'lazy'. |
| `string` | `[background_image_fetchpriority]` | Optional fetchpriority for the background image. Use 'high' with eager LCP images. |
| `string` | `[background_image_sizes]` | Responsive sizes attribute for the background image. Default: 'auto' for lazy images, '100vw' for eager images. |
| `string` | `[background_image_widths]` | Comma-separated pixel widths for the background image srcset. Default: '375,550,750,1100,1500'. |
| `string` | `[attributes]` | Arbitrary HTML attributes on the wrapper (e.g. role, aria-*, id, data-*). |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `fill` | Fill | `select` | `auto` | Automatic keeps the existing background. Options: `auto` (Automatic), `color` (Color), `image` (Image) |
| `background` | Background | `color` | — | — |
| `background_image` | Background image | `image_picker` | — | — |
| `padding` | Padding | `select` | — | Options: `` (None), `py-8` (Small), `py-16` (Medium), `py-24` (Large), `py-32` (Extra large) |


### Usage Example
```liquid
Constrained page content
  {% block 'container', class: 'w-full max-w-page mx-auto px-margin' %}
    <h1>Page title</h1>
    <p>Body copy goes here.</p>
  {% endblock %}

Color Fill suppressing an existing hero image
  {% block 'container', fill: 'color', background_image: hero_image %}
    <h1>Welcome</h1>
  {% endblock %}

Image Fill with an eager full-bleed hero
  {% block 'container', fill: 'image', class: 'min-h-hero overflow-hidden', background_image: hero_image, background_image_loading: 'eager', background_image_fetchpriority: 'high', background_image_sizes: '100vw', attributes: 'aria-labelledby="hero-heading"' %}
    <h1 id="hero-heading">Welcome</h1>
  {% endblock %}

Semantic tag override for a page region
  {% block 'container', tag: 'aside', class: 'px-margin max-w-page mx-auto w-full' %}
    <p>Related information</p>
  {% endblock %}
```


---

<a id="featured-collection"></a>
## `featured-collection.liquid` — Featured collection

- **Source file:** `blocks/featured-collection.liquid`

### Overview
Full-width semantic section shell for a caller-authored featured collection.
The caller owns the collection source, heading, link, and product/placeholder
cards; the entire pre-rendered body is placed inside this section. It cannot
read this block's settings from the body.

The collection setting is an editor binding: callers pass the same resource
their body reads (`collection: featured_collection`), and the
editor's picker follows that value's provenance to rewrite the caller's
`collections.<handle>` source.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional CSS classes on the <section>. Vertical padding belongs to the padding setting. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the <section>. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `collection` | Collection | `collection` | — | — |


### Usage Example
```liquid
{% assign featured_collection = collections.all %}
  {% block 'featured-collection', collection: featured_collection %}
    {% block 'heading', tag: 'h2', variant: 'xl' %}{{ featured_collection.title | escape }}{% endblock %}
  {% endblock %}
```


---

<a id="footer"></a>
## `footer.liquid` — Footer

- **Source file:** `blocks/footer.liquid`

### Overview
Renders the storefront's semantic `<footer>` wrapper as a dedicated Canvas
selection surface. It mirrors the container block's background and padding
controls without exposing a background image. Body content is composed via
`{{ content }}`.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Tailwind utilities other than vertical padding; the padding setting owns `py-*`, `pt-*`, and `pb-*`. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the footer. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `background` | Background | `color` | — | — |
| `padding` | Padding | `select` | — | Options: `` (None), `py-8` (Small), `py-16` (Medium), `py-24` (Large), `py-32` (Extra large) |


### Usage Example
```liquid
{% block 'footer', class: 'w-full max-w-page mx-auto px-margin' %}
    <p>&copy; {{ 'now' | date: '%Y' }} {{ shop.name }}</p>
  {% endblock %}
```


---

<a id="gift-card"></a>
## `gift-card.liquid` — Gift card

- **Source file:** `blocks/gift-card.liquid`

### Overview
Renders the complete gift-card redemption experience from the active
`gift_card` and `shop` drops: heading and available balance, the dimensional
Plain card carrying the merchant identity and value, the merchant logo or
store-name fallback, redemption instructions, the copyable code, and the
caller-composed actions. Its body renders in the action slot after the code
and before copy feedback / Wallet. The caller must derive its copy target and
code description ID from the same `id` it passes here; body content cannot
read this block's locals. The card material is code-owned; no design selector
is rendered or exposed as a block setting. Render at most once per page
because its artwork style tag is emitted per instance.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[id]` | Stable component/command target ID. Defaults to `gift-card-<block.id>`; callers composing copy actions must supply a known unique ID and use `<id>-code` for aria-describedby. |
| `string` | `[class]` | Additional Tailwind utilities for the top-level element. |
| `string` | `[attributes]` | Additional attributes passed through to the top-level element. |


### Schema Settings
_No configurable settings._


### Usage Example
```liquid
{% assign gift_card_id = 'gift-card-redemption' %}
  {% assign gift_card_code_id = gift_card_id | append: '-code' %}
  {% assign gift_card_unusable = false %}
  {% if gift_card.enabled == false or gift_card.expired %}{% assign gift_card_unusable = true %}{% endif %}
  {% block 'gift-card', id: gift_card_id %}
    {% capture copy_attributes %}aria-describedby="{{ gift_card_code_id | escape }}"{% endcapture %}
    {% block 'button', commandfor: gift_card_id, command: '--copy-code', disabled: gift_card_unusable, attributes: copy_attributes %}{{ 'gift_card.copy_code' | t }}{% endblock %}
  {% endblock %}
```


---

<a id="header"></a>
## `header.liquid` — Header

- **Source file:** `blocks/header.liquid`

### Overview
Renders the storefront's semantic `<header>` wrapper as a dedicated Canvas
selection surface. It mirrors the container block's background and padding
controls without exposing a background image. Body content is composed via
`{{ content }}`.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Tailwind utilities other than vertical padding; the padding setting owns `py-*`, `pt-*`, and `pb-*`. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the header. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `background` | Background | `color` | — | — |
| `padding` | Padding | `select` | — | Options: `` (None), `py-8` (Small), `py-16` (Medium), `py-24` (Large), `py-32` (Extra large) |


### Usage Example
```liquid
{% block 'header', class: 'w-full' %}
    <nav aria-label="Main navigation">...</nav>
  {% endblock %}
```


---

<a id="heading"></a>
## `heading.liquid` — Heading

- **Source file:** `blocks/heading.liquid`

### Overview
Renders a heading with five visual sizes. The template controls the semantic HTML tag independently of size.
Body content is composed via `{{ content }}`. Tailwind utilities use the
stock Tailwind sizes and the merchant-configurable font families.
The variant selects a size; class supplies additional styling.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[tag]` | HTML element. Default: h2. |
| `string` | `[class]` | Additional Tailwind utilities appended after the typography utilities. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color` | Color | `color` | — | — |
| `variant` | Size | `select` | `lg` | Options: `2xl` (2XL), `xl` (XL), `lg` (L), `md` (M), `sm` (S) |


### Usage Example
```liquid
{% block 'heading' %}Example heading{% endblock %}
```


---

<a id="image"></a>
## `image.liquid` — Image

- **Source file:** `blocks/image.liquid`

### Overview
Renders a responsive image using Shopify's image_url and image_tag filters with
srcset generation. Base classes are `w-full h-full object-cover` — callers should
provide a parent element with a defined height (via aspect ratio or fixed dimensions)
for object-cover to take effect.

Output contract: image, texture-placeholder and opt-in surface-placeholder roots emit data-aspect-ratio
from the escaped aspect_ratio value (schema default: 'aspect-auto';
missing or empty values emit data-aspect-ratio=""). Parent :has() selectors can use
the selected ratio even when an Auto placeholder renders with square geometry.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `image` | `[fallback_image]` | Shopify image fallback used when image is empty. |
| `string` | `[fallback_src]` | Image URL used when neither image nor fallback_image is set, such as a store template's stock photo. It renders as a plain img without srcset, at the width its URL asks the CDN for. |
| `number` | `[fallback_width]` | Intrinsic width of fallback_src, for its img's width attribute. Give it with fallback_src. |
| `number` | `[fallback_height]` | Intrinsic height of fallback_src, for its img's height attribute. Give it with fallback_src. |
| `string` | `[sizes]` | Responsive sizes attribute. Default: 'auto'; normalized to '100vw' when loading is eager. |
| `string` | `[loading]` | Optional image loading strategy. When omitted, the existing attributes passthrough controls loading. |
| `string` | `[widths]` | Comma-separated pixel widths for srcset. Default: '375,550,750,1100,1500'. |
| `string` | `[alt]` | Fallback alt text when image.alt is blank |
| `number` | `[seed]` | Stable seed for the placeholder texture when image is blank. Default: 1. |
| `string` | `[placeholder_kind]` | Placeholder context used to vary the gradient composition. 'surface' opts into the plain video-poster fallback. Default: 'image'. |
| `string` | `[class]` | CSS classes applied to the img element (rounding, sizing overrides, etc.) |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element (e.g. 'loading="eager" fetchpriority="high"'). Must be developer-supplied literals — never connected to merchant settings or user input. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Image | `image_picker` | — | — |
| `aspect_ratio` | Ratio | `select` | `aspect-auto` | Options: `aspect-auto` (Auto), `aspect-square` (Square), `aspect-video` (Video), `aspect-[3/4]` (Portrait) |


### Usage Example
```liquid
{% block 'image', image: product.featured_image %}{% endblock %}
  {% block 'image', fallback_image: collections.all.products.first.featured_image, class: 'rounded', sizes: '(min-width: 768px) 50vw, 100vw' %}{% endblock %}
  {% block 'image', fallback_src: 'https://cdn.shopify.com/s/files/1/0000/0001/files/hero.png?width=1600', fallback_width: 1600, fallback_height: 900, alt: hero_alt %}{% endblock %}
```


---

<a id="link"></a>
## `link.liquid` — Link

- **Source file:** `blocks/link.liquid`

### Overview
Renders an ordinary text link as an `<a>`. Use this block for standalone
navigation links, not commands, form submitters, card overlays, or
platform-owned links. Body content is composed via `{{ content }}`.

The URL is a schema setting. Call sites override it with the bare `url:`
kwarg; when it is blank, the link falls back to the storefront root route
so the rendered anchor always has a valid destination.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional Tailwind classes appended to the link treatment. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the anchor. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `url` | Link | `url` | — | — |


### Usage Example
```liquid
{% block 'link', url: routes.all_products_collection_url %}Browse products{% endblock %}
```


---

<a id="logo"></a>
## `logo.liquid` — Logo

- **Source file:** `blocks/logo.liquid`

### Overview
Renders the shop's brand mark as a link to the storefront homepage. Falls
back to the shop name in text when no logo image is set. Used in the header
of `layout/theme.liquid`.

The image resolves from `image`, then `shop.brand.logo`,
then text fallback. Callers can set `image:`. Logo size and
custom height also come from the block's editor settings.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional CSS classes on the root `<a>` element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root `<a>` element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `image` | Logo image | `image_picker` | — | Custom logo image for this placement. |
| `size` | Size | `select` | `logo-size-custom` | Options: `w-16` (Small), `w-24` (Medium), `w-32` (Large), `logo-size-custom` (Custom) |
| `height` | Logo height | `range` | `32` | Only applied when the custom size option is selected. Range: `16`–`80` (step `4`px) |


### Usage Example
```liquid
{% block 'logo' %}{% endblock %}

  {% block 'logo', class: 'mx-auto' %}{% endblock %}
```


---

<a id="main-menu"></a>
## `main-menu.liquid` — Main menu

- **Source file:** `blocks/main-menu.liquid`

### Overview
Renders the primary navigation. The desktop `<nav>` uses multi-level
`s-nav-dropdown` behavior; the specialized mobile drawer is composed from
this block so both presentations use the same selected menu. When no menu is
selected, the standard `main-menu` link list is used automatically. If that
fallback has no links, the desktop nav is omitted while the mobile drawer
remains available for its localization controls. Optional body content
renders before the desktop link list.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional CSS classes on the desktop `<nav>` element. Overrides the default desktop layout classes when set. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root `<nav>` element. |
| `string` | `mobile_nav_close_button` | Captured layout-owned close button for mobile-nav-drawer. @required |
| `string` | `mobile_nav_localization_submit` | Captured layout-owned submit button for the mobile language selector. @required |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `menu` | Menu | `link_list` | `main-menu` | Pick which navigation menu to display. |
| `variant` | Text style | `select` | `body-sm` | Options: `display` (Display), `heading-xl` (Heading extra large), `heading-lg` (Heading large), `heading-md` (Heading medium), `heading-sm` (Heading small), `body-lg` (Body large), `body` (Body), `body-sm` (Body small), `overline` (Overline) |
| `color` | Color | `color` | — | — |
| `dropdown_color` | Dropdown color | `color` | — | — |
| `mega_menu` | Mega menu | `checkbox` | `true` | Menu items with one level of sub-links open a full-width panel with large type and a preview image. Deeper menus keep the standard dropdown. |


### Usage Example
```liquid
{%- capture close_attributes -%}aria-label="{{ 'general.close' | t | escape }}"{%- endcapture -%}
  {%- capture mobile_close -%}
    {% block 'button', commandfor: 'mobile-nav-drawer', command: 'close', variant: 'button-ghost', class: 'ms-auto size-touch-target rounded hover:bg-transparent hover:opacity-70', attributes: close_attributes %}<span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}
  {%- endcapture -%}
  {% capture update_button %}
    {% block 'button', type: 'submit', variant: 'button-secondary', class: 'rounded-button button-inline' %}{{ 'localization.update_language' | t }}{% endblock %}
  {% endcapture %}
  {% block 'main-menu', mobile_nav_close_button: mobile_close, mobile_nav_localization_submit: update_button %}{% endblock %}
```


---

<a id="overline"></a>
## `overline.liquid` — Overline

- **Source file:** `blocks/overline.liquid`

### Overview
Renders overline text with a fixed typography style.
Body content is composed via `{{ content }}`. Tailwind utilities use the
stock Tailwind sizes and the merchant-configurable font families.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[tag]` | HTML element. Default: p. |
| `string` | `[class]` | Additional Tailwind utilities appended after the typography utilities. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color` | Color | `color` | — | — |


### Usage Example
```liquid
{% block 'overline' %}Example overline{% endblock %}
```


---

<a id="pagination"></a>
## `pagination.liquid` — Pagination

- **Source file:** `blocks/pagination.liquid`

### Overview
Renders accessible pagination controls using Shopify's paginate object.

One numbered treatment is shared by every paginated template so storefront and
Canvas presentation stay consistent. The active page uses the theme's
interactive tokens; there is no per-block style or color override.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `object` | `paginate` | Shopify paginate object; provided by a `paginate` tag in the calling template. @required |
| `string` | `[class]` | Additional classes to apply to the nav element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |
| `string` | `[prev]` | HTML content to replace the default left-arrow icon inside the previous button wrapper. |
| `string` | `[next]` | HTML content to replace the default right-arrow icon inside the next button wrapper. |
| `string` | `[summary]` | HTML content rendered before the `<nav>` element (e.g. "Showing 1–24 of 96 results"). |


### Schema Settings
_No configurable settings._


### Usage Example
```liquid
{% paginate collection.products by 24 %}
    {% for product in collection.products %}
      ...
    {% endfor %}
    {% block 'pagination', paginate: paginate %}{% endblock %}
  {% endpaginate %}
```


---

<a id="predictive-search"></a>
## `predictive-search.liquid` — Predictive search

- **Source file:** `blocks/predictive-search.liquid`

### Overview
Renders the global predictive-search component/dialog shell. Its caller owns
the live form and both coordinated partial regions, including editable result
cards and the view-all control. Open with a trigger button using
`commandfor="predictive-search" command="show-modal"`.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional CSS classes to append to the root element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
_No configurable settings._


### Usage Example
```liquid
{% block 'predictive-search' %}
    <s-live-form partial="predictive-results,predictive-meta">...</s-live-form>
    {% partial 'predictive-results' %}...{% endpartial %}
  {% endblock %}
```


---

<a id="price"></a>
## `price.liquid` — Price

- **Source file:** `blocks/price.liquid`

### Overview
Renders a product price block, handling sale prices, compare-at prices,
savings percentages, and price ranges. Uses semantic color tokens so sale
prices are visually distinct from regular prices.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `number` | `price` | Current price in cents (e.g. variant.price). @required |
| `number` | `[compare_at_price]` | Original/compare-at price in cents. When greater than price, the item is considered on sale. |
| `number` | `[price_min]` | Minimum price for product ranges (e.g. product.price_min). |
| `number` | `[price_max]` | Maximum price for product ranges (e.g. product.price_max). |
| `boolean` | `[show_currency]` | When true, uses the money_with_currency filter. Default: false. |
| `string` | `[class]` | Additional CSS classes to append to the root element. Weight follows the variant, so pass `font-medium` here when the composition wants an emphasized price. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color` | Color | `color` | — | — |
| `variant` | Text style | `select` | `body` | Options: `display` (Display), `heading-xl` (Heading extra large), `heading-lg` (Heading large), `heading-md` (Heading medium), `heading-sm` (Heading small), `body-lg` (Body large), `body` (Body), `body-sm` (Body small), `overline` (Overline) |


### Usage Example
```liquid
{% block 'price', price: variant.price %}{% endblock %}
  {% block 'price', price: variant.price, compare_at_price: variant.compare_at_price %}{% endblock %}
  {% block 'price', price: variant.price, price_min: product.price_min, price_max: product.price_max %}{% endblock %}
  {% block 'price', price: variant.price, compare_at_price: variant.compare_at_price, show_currency: true %}{% endblock %}
  {% block 'price', price: variant.price, variant: 'heading-sm', class: 'font-medium' %}{% endblock %}
```


---

<a id="quantity-selector"></a>
## `quantity-selector.liquid` — Quantity selector

- **Source file:** `blocks/quantity-selector.liquid`

### Overview
Renders a numeric quantity selector using the `<s-quantity-selector>` Web
Component. Decrement and increment buttons flank a number input. The Web
Component handles clamping, step arithmetic, and button disabled states.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[name]` | Input name attribute. |
| `string` | `[id]` | Input id attribute. |
| `number` | `[value]` | Initial quantity. Default: 1. |
| `number` | `[min]` | Minimum allowed value. Default: 1. |
| `number` | `[max]` | Maximum allowed value. When blank/nil, no maximum is enforced. |
| `number` | `[step]` | Step increment. Default: 1. |
| `boolean` | `[disabled]` | Disables all interactive elements. Default: false. |
| `string` | `[class]` | Additional CSS classes to append to the component element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `style` | Style | `select` | `quantity-selector-outlined` | Options: `quantity-selector-outlined` (Outlined), `quantity-selector-filled` (Filled) |
| `button_color` | Button color | `color` | — | — |


### Usage Example
```liquid
{% block 'quantity-selector' %}{% endblock %}
  {% block 'quantity-selector', name: 'quantity', value: 2, min: 1, max: 10 %}{% endblock %}
  {% block 'quantity-selector', name: 'qty', id: 'product-qty', disabled: true %}{% endblock %}
```


---

<a id="richtext"></a>
## `richtext.liquid` — Rich text

- **Source file:** `blocks/richtext.liquid`

### Overview
Renders rich HTML using the theme's RTE prose treatment. The schema-backed
text setting supports Shopify dynamic sources such as product descriptions.
Caller-supplied body content renders after the configured text.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[class]` | Additional Tailwind classes appended to the root element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `text` | Rich text | `richtext` | — | — |


### Usage Example
```liquid
Product description dynamic source
  {% block 'richtext', text: product.description %}{% endblock %}

Caller-composed rich HTML
  {% block 'richtext' %}<p>Detailed information</p>{% endblock %}
```


---

<a id="text"></a>
## `text.liquid` — Text

- **Source file:** `blocks/text.liquid`

### Overview
Renders body text with three visual sizes. The template can retain a heading tag for card titles without changing the visual text style.
Body content is composed via `{{ content }}`. Tailwind utilities use the
stock Tailwind sizes and the merchant-configurable font families.
The variant selects a size; class supplies additional styling.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[tag]` | HTML element. Default: p. |
| `string` | `[class]` | Additional Tailwind utilities appended after the typography utilities. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color` | Color | `color` | — | — |
| `variant` | Size | `select` | `md` | Options: `lg` (L), `md` (M), `sm` (S) |


### Usage Example
```liquid
{% block 'text' %}Example text{% endblock %}
```


---

<a id="variant-picker"></a>
## `variant-picker.liquid` — Variant picker

- **Source file:** `blocks/variant-picker.liquid`

### Overview
Renders one product option as a fieldset. Swatch controls are generated from
option values via the internal swatch snippet only when every value has swatch
data and the effective style is swatch. Otherwise it renders a native dropdown
or pill controls. Size and shape belong to this picker usage, not individual
generated swatches. This block is self-contained: callers must leave the
required block/endblock body empty; it has no content outlet. The product
form owns the sole selected-variant hidden input outside this block.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `product` | `product` | Shopify product object used for the default form ID. @required |
| `object` | `option` | One entry from product.options_with_values. @required |
| `string` | `[form_id]` | HTML id of the parent `<form>` element. Defaults to the product id. |
| `string` | `[option_type]` | Selector style. Overrides style when provided. Default: 'swatch'. One of: 'buttons'\|'dropdown'\|'swatch'. Swatch mode falls back to buttons for options without swatch data. |
| `boolean` | `[show_selected_value]` | When true, append `: <selected value>` after the option name in the legend. Default: false. |
| `string` | `[class]` | Additional CSS classes to append to the root element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `style` | Style | `select` | `swatch` | Options: `swatch` (Swatch), `buttons` (Buttons), `dropdown` (Dropdown) |
| `size` | Size | `select` | `swatch-md` | Options: `swatch-sm` (Small), `swatch-md` (Medium), `swatch-lg` (Large) |
| `shape` | Shape | `select` | `rounded-full` | Options: `rounded-none` (Square), `rounded-md` (Rounded), `rounded-full` (Circle) |
| `radius` | Corner radius | `select` | `rounded-md` | Options: `rounded-none` (None), `rounded-md` (Medium), `rounded-full` (Pill) |


### Usage Example
```liquid
{% for option in product.options_with_values %}
    {% block 'variant-picker', product: product, option: option, show_selected_value: true, radius: 'rounded-full', size: 'swatch-lg', shape: 'rounded-md' %}{% endblock %}
  {% endfor %}
```


---

<a id="video"></a>
## `video.liquid` — Video

- **Source file:** `blocks/video.liquid`

### Overview
Renders video content: Shopify-hosted video via video_tag, or external
YouTube/Vimeo via deferred iframe loading. Shows a poster image with play
button; the `<s-video>` Web Component handles click-to-load for external videos.
The caller owns an image block in the external poster body. Hosted video ignores the body.

### Caller Parameters (`@param`)
| Type | Name | Description |
|---|---|---|
| `string` | `[caption_url]` | URL of a WebVTT captions file. When provided, adds a <track> element inside the Shopify-hosted video. |
| `string` | `[class]` | Additional CSS classes applied to the top-level element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Schema Settings
| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `video` | Video | `video` | — | — |
| `ratio` | Ratio | `select` | `aspect-auto` | Options: `aspect-auto` (Auto), `aspect-square` (Square), `aspect-video` (Video (16:9)), `aspect-[3/4]` (Portrait (3:4)) |
| `autoplay` | Autoplay | `checkbox` | `false` | — |
| `loop` | Loop | `checkbox` | `false` | — |
| `muted` | Muted | `checkbox` | `false` | — |
| `plays_inline` | Plays inline | `checkbox` | `false` | — |
| `pause_on_hover` | Pause on hover | `checkbox` | `false` | — |
| `youtube_id` | YouTube ID | `text` | — | — |
| `vimeo_id` | Vimeo ID | `text` | — | — |


### Usage Example
```liquid
{% block 'video', video: product.media[0] %}{% endblock %}
  {% block 'video', youtube_id: 'dQw4w9WgXcQ' %}
    {% block 'image', image: product.featured_image, loading: 'lazy', placeholder_kind: 'surface' %}{% endblock %}
  {% endblock %}
  {% block 'video', vimeo_id: '123456789', class: 'aspect-4/3' %}
    {% block 'image', loading: 'lazy', placeholder_kind: 'surface' %}{% endblock %}
  {% endblock %}
  {% block 'video', youtube_id: 'abc123' %}
    {% block 'image', image: image, loading: 'eager', sizes: 'auto', placeholder_kind: 'surface' %}{% endblock %}
  {% endblock %}
```
