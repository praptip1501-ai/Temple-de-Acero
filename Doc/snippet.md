# Snippets (`snippets/`)

Complete reference for all **45 snippets** in `snippets/`, including `{% doc %}` parameters, usage examples, and callers.

## Table of Contents
- [`article-card.liquid`](#article-card)
- [`cart-discount-code.liquid`](#cart-discount-code)
- [`cart-discount-list.liquid`](#cart-discount-list)
- [`cart-drawer.liquid`](#cart-drawer)
- [`cart-line-details.liquid`](#cart-line-details)
- [`cart-line-item.liquid`](#cart-line-item)
- [`cart-upsell.liquid`](#cart-upsell)
- [`chapter-eyebrow.liquid`](#chapter-eyebrow)
- [`chapter-next.liquid`](#chapter-next)
- [`command-polyfill.liquid`](#command-polyfill)
- [`day-clock.liquid`](#day-clock)
- [`drawer.liquid`](#drawer)
- [`filter-group.liquid`](#filter-group)
- [`filter-panel.liquid`](#filter-panel)
- [`filter-value.liquid`](#filter-value)
- [`filters.liquid`](#filters)
- [`form-field.liquid`](#form-field)
- [`formula-row.liquid`](#formula-row)
- [`free-shipping-progress.liquid`](#free-shipping-progress)
- [`icon-line-arrow.liquid`](#icon-line-arrow)
- [`import-map.liquid`](#import-map)
- [`listing-pagination.liquid`](#listing-pagination)
- [`localization-form.liquid`](#localization-form)
- [`meta-tags.liquid`](#meta-tags)
- [`mobile-nav-drawer.liquid`](#mobile-nav-drawer)
- [`notification-host.liquid`](#notification-host)
- [`pdp-add-button.liquid`](#pdp-add-button)
- [`pdp-collapsible.liquid`](#pdp-collapsible)
- [`pdp-gift-recipient.liquid`](#pdp-gift-recipient)
- [`pdp-media-item.liquid`](#pdp-media-item)
- [`pdp-pickup.liquid`](#pdp-pickup)
- [`pdp-selling-plans.liquid`](#pdp-selling-plans)
- [`pdp-variant-picker.liquid`](#pdp-variant-picker)
- [`pdp-zoom.liquid`](#pdp-zoom)
- [`placeholder-texture.liquid`](#placeholder-texture)
- [`product-card-editorial.liquid`](#product-card-editorial)
- [`quick-add-modal.liquid`](#quick-add-modal)
- [`skip-link.liquid`](#skip-link)
- [`social-icons.liquid`](#social-icons)
- [`sr-announcer.liquid`](#sr-announcer)
- [`standard-actions-config.liquid`](#standard-actions-config)
- [`swatch.liquid`](#swatch)
- [`theme-scripts.liquid`](#theme-scripts)
- [`theme-styles.liquid`](#theme-styles)
- [`unit-price.liquid`](#unit-price)

---

<a id="article-card"></a>
## `article-card.liquid`

- **Source file:** `snippets/article-card.liquid`
- **Used by:** `sections/main-blog.liquid`

### Overview
Journal card: image (or a tinted texture with the title when an article has no image), first tag as eyebrow,
title, date and an optional excerpt. The whole card is one link target through the title's stretched link.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `article` | The article. @required |
| `number` | `[index]` | Position, used to vary the placeholder texture. |
| `boolean` | `[feature]` | Larger, wide treatment for the lead article. |
| `string` | `[sizes]` | The image sizes attribute. |
| `string` | `[loading]` | 'lazy' (default) or 'eager'. |
| `string` | `[fetchpriority]` | Image fetch priority. |
| `boolean` | `[show_excerpt]` | Show the excerpt. |
| `boolean` | `[show_author]` | Show the author with the date. |


### Usage Example
```liquid
{% render 'article-card', article: article, index: forloop.index, show_excerpt: true %}
```


---

<a id="cart-discount-code"></a>
## `cart-discount-code.liquid`

- **Source file:** `snippets/cart-discount-code.liquid`
- **Used by:** `layout/theme.liquid`, `sections/main-cart.liquid`

### Overview
Renders a native discount-code disclosure for an owning `<s-cart>` element.
The input stays outside cart form submission; `s-cart.js` applies it through
Shopify Standard Actions when the button is pressed or Enter is used.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `cart_id` | The id of the owning `<s-cart>` element for command targeting. @required |
| `string` | `input_id` | A unique id for the discount-code input and label. @required |
| `string` | `[class]` | Additional CSS classes for the disclosure. |


### Usage Example
```liquid
{% render 'cart-discount-code', cart_id: 'cart', input_id: 'cart-discount-input' %}
```


---

<a id="cart-discount-list"></a>
## `cart-discount-list.liquid`

- **Source file:** `snippets/cart-discount-list.liquid`
- **Used by:** `layout/theme.liquid`, `sections/main-cart.liquid`

### Overview
Renders the cart-level discount applications and their allocated savings.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `cart` | Shopify cart object containing discount applications. @required |
| `string` | `[class]` | Additional CSS classes for the discount list. |


### Usage Example
```liquid
{% render 'cart-discount-list', cart: cart, class: 'mb-4' %}
```


---

<a id="cart-drawer"></a>
## `cart-drawer.liquid`

- **Source file:** `snippets/cart-drawer.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Global cart drawer shell. The layout owns the rendered header/body/footer
captures, including their cart partials and independently editable blocks.
This utility keeps the fixed dialog identity, accessible label and script wiring.
Render once inside the layout header region; the caller's heading must use
the matching heading ID in attributes; cart commands target its supplied s-cart elements.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `header` | Captured title/count/close-control region. @required |
| `string` | `content` | Captured cart body and cart-drawer partial. @required |
| `string` | `footer` | Captured cart-drawer-footer partial, including the cart form. @required |
| `string` | `attributes` | Drawer attributes including aria-labelledby for the caller-owned header. @required |


### Usage Example
```liquid
Layout-owned captures (see layout/theme.liquid for the complete composition)
  {% render 'cart-drawer', header: cart_drawer_header, content: cart_drawer_content, footer: cart_drawer_footer, attributes: 'aria-labelledby="cart-drawer-title"' %}
```


---

<a id="cart-line-details"></a>
## `cart-line-details.liquid`

- **Source file:** `snippets/cart-line-details.liquid`
- **Used by:** `snippets/cart-line-item.liquid`

### Overview
Line details shared by the cart drawer and cart page: the subscription plan a line was added with, and any
line item properties the shopper entered (gift card recipient, personalisation). Properties whose names start
with an underscore are private to apps and stay hidden; file uploads show as a link.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `item` | The cart line item. |
| `string` | `[class]` | Classes for each detail row. |



---

<a id="cart-line-item"></a>
## `cart-line-item.liquid`

- **Source file:** `snippets/cart-line-item.liquid`
- **Used by:** `layout/theme.liquid`, `sections/main-cart.liquid`

### Overview
Renders a single cart line item with quantity controls and remove button.
Supports full (cart page) and compact (cart drawer) layouts. The caller owns
independently editable image, unit-price and remove-button blocks and passes
their rendered captures; this utility owns native row/quantity/discount markup.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `line_item` | `item` | Shopify cart line item object. @required |
| `string` | `cart_id` | The id of the parent `<s-cart>` element for commandfor targeting. @required |
| `boolean` | `[compact]` | When true, renders the compact two-row stacked layout for drawers. Default: false. |
| `string` | `[media]` | Caller-rendered image block, placed in the existing media frame when item.image exists. |
| `string` | `unit_price` | Caller-rendered price block for item.original_price. @required |
| `string` | `remove_button` | Caller-rendered remove button targeting cart_id and the item's line key. @required |
| `string` | `[leading]` | Optional caller markup placed before the image in the compact layout, such as a selection checkbox. |
| `string` | `[class]` | Additional CSS classes to append to the root element. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the root element. |


### Usage Example
```liquid
{% render 'cart-line-item', item: item, cart_id: 'cart', compact: false, media: line_media, unit_price: line_unit_price, remove_button: line_remove_button %}
  {% render 'cart-line-item', item: item, cart_id: 'cart-drawer-items', compact: true, media: line_media, unit_price: line_unit_price, remove_button: line_remove_button %}
```


---

<a id="cart-upsell"></a>
## `cart-upsell.liquid`

- **Source file:** `snippets/cart-upsell.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
"Pairs well with" row for the cart drawer. Suggests available products from the collection chosen in
Theme settings > Cart, skipping anything already in the cart. Rendered inside the cart-drawer partial,
so it re-renders after every cart change. Each tile adds its first available variant through <s-card-add>.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `cart` | The cart. @required |


### Usage Example
```liquid
{% render 'cart-upsell', cart: cart %}
```


---

<a id="chapter-eyebrow"></a>
## `chapter-eyebrow.liquid`

- **Source file:** `snippets/chapter-eyebrow.liquid`
- **Used by:** `sections/close.liquid`, `sections/goals.liquid`, `sections/hero.liquid`, `sections/label.liquid`, `sections/prime.liquid`, `sections/range.liquid`, `sections/recover.liquid`, `sections/spotlight.liquid`, `sections/stacks.liquid`

### Overview
The one timestamp line every homepage chapter opens with, so the day reads as a single script: time, then a hairline.
Color comes from the surrounding scheme's --scheme-accent (Citron on dark, Obsidian on Chalk).

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `timestamp` | Time of day, such as 05:30. Renders nothing when blank. |
| `string` | `[class]` | Extra classes for the wrapper. |


### Usage Example
```liquid
{% render 'chapter-eyebrow', timestamp: section.settings.timestamp %}
```


---

<a id="chapter-next"></a>
## `chapter-next.liquid`

- **Source file:** `snippets/chapter-next.liquid`
- **Used by:** `sections/goals.liquid`, `sections/hero.liquid`, `sections/label.liquid`, `sections/prime.liquid`, `sections/range.liquid`, `sections/recover.liquid`, `sections/spotlight.liquid`, `sections/stacks.liquid`

### Overview
The shared "next chapter" cue. It points at the section below; on the homepage, day-clock.js retargets it to the next real chapter so thin bands like the ticker are skipped.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `label` | Visible label, such as "06:00 Prime". Renders nothing when blank. |
| `number` | `index` | The current section.index. |
| `string` | `[class]` | Extra classes for positioning. |


### Usage Example
```liquid
{% render 'chapter-next', label: section.settings.next_label, index: section.index %}
```


---

<a id="command-polyfill"></a>
## `command-polyfill.liquid`

- **Source file:** `snippets/command-polyfill.liquid`
- **Used by:** `layout/password.liquid`, `layout/theme.liquid`, `templates/gift_card.liquid`

### Overview
Inline Invoker Commands API fallback for browsers without
`HTMLButtonElement.prototype.commandForElement`. Native-supporting browsers
no-op; otherwise a single delegated click listener resolves `commandfor` to an
element and applies the `command` (`show-modal`, `close`, `show-popover`,
`hide-popover`, or a `--custom` CommandEvent dispatch).

It stays an inline classic script — not a module asset — so every `commandfor`
button works as soon as the document parses, with no extra request and no window
where clicking a trigger does nothing.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'command-polyfill' %}
```


---

<a id="day-clock"></a>
## `day-clock.liquid`

- **Source file:** `snippets/day-clock.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
The homepage's running clock. It shows the time of the chapter in view and how far through the day the visitor is, so separate sections read as one script.
Decorative: every chapter already prints its own timestamp, so the clock is hidden from assistive tech. Desktop only; it never covers mobile content.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% if template.name == 'index' %}{% render 'day-clock' %}{% endif %}
```


---

<a id="drawer"></a>
## `drawer.liquid`

- **Source file:** `snippets/drawer.liquid`
- **Used by:** `snippets/cart-drawer.liquid`, `snippets/mobile-nav-drawer.liquid`

### Overview
Renders a drawer panel using a native `<dialog>` element. Opens via
Invoker Commands (`commandfor`/`command="show-modal"` on trigger buttons),
closes via `command="close"`, Escape key, or backdrop click. CSS handles
slide animations via `@starting-style` and `transition-behavior: allow-discrete`.
The `<s-dialog>` Web Component handles backdrop-click-to-close and
responsive breakpoint auto-close.

The drawer uses a flex-col layout: the header and footer are pinned (`shrink-0`),
and the body scrolls independently (`flex-1 overflow-y-auto`). The footer region
is only rendered when a `footer` capture is provided. Pass a `header` capture to
completely replace the built-in title/close-button header with custom HTML.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `id` | Unique HTML id applied to the `<dialog>` element. @required |
| `string` | `content` | HTML or text rendered in the scrollable body of the drawer. @required |
| `string` | `[position]` | Edge from which the drawer slides in. Default: 'right'. One of: 'left'\|'right'\|'bottom'. |
| `string` | `[title]` | Optional heading rendered in the drawer header alongside the close button |
| `string` | `[close_button]` | Captured button block rendered as the drawer close control. Required when not using a custom `header`. Must be authored at the template/layout with `commandfor` matching this drawer's `id` and `command="close"`. |
| `string` | `[header]` | Custom HTML to replace the built-in header (title + close button) entirely. When provided, the caller owns the close button within the custom header. |
| `string` | `[footer]` | HTML content pinned to the bottom of the drawer |
| `string` | `[class]` | Additional CSS classes to append to the `<dialog>` element |
| `string` | `[attributes]` | Additional HTML attributes passed through to the `<dialog>` element. When a custom `header` is provided, include `aria-labelledby` pointing to a heading ID in the custom header to provide an accessible name. |
| `boolean` | `[close_on_navigate]` | Close the drawer when an `<a>` inside it is clicked (for client-side navigation) |


### Usage Example
```liquid
Default header with title and close button
  {% capture drawer_content %}
    <p class="text-sm">Cart items go here.</p>
  {% endcapture %}
  {%- assign close_label = 'general.close' | t -%}
  {%- capture drawer_close_attrs -%}aria-label="{{ close_label | escape }}"{%- endcapture -%}
  {% capture drawer_close_button %}
    {% block 'button', commandfor: 'example-drawer', command: 'close', variant: 'button-ghost', class: 'size-touch-target rounded hover:bg-transparent hover:opacity-70', autofocus: true, attributes: drawer_close_attrs %}<span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}
  {% endcapture %}
  {% render 'drawer', id: 'example-drawer', title: 'Your cart', content: drawer_content, close_button: drawer_close_button %}

No-title header with close button only
  {% capture simple_content %}
    <p class="text-sm">Drawer body content.</p>
  {% endcapture %}
  {%- assign close_text = 'general.close' | t -%}
  {%- capture simple_close_attrs -%}aria-label="{{ close_text | escape }}"{%- endcapture -%}
  {% capture simple_close_button %}
    {% block 'button', commandfor: 'simple-drawer', command: 'close', variant: 'button-ghost', class: 'size-touch-target rounded hover:bg-transparent hover:opacity-70', autofocus: true, attributes: simple_close_attrs %}<span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}
  {% endcapture %}
  {% render 'drawer', id: 'simple-drawer', content: simple_content, close_button: simple_close_button %}

Custom header (caller owns close button)
  {% capture custom_header %}
    <div class="flex items-center justify-between p-4 border-b border-border shrink-0">
      <h2 id="cart-drawer-composed-title" class="text-lg font-medium text-on-surface">Your cart</h2>
      {% capture custom_close_attrs %}aria-label="{{ 'general.close' | t | escape }}"{% endcapture %}
      {% block 'button', commandfor: 'cart-drawer-composed', command: 'close', variant: 'button-ghost', class: 'size-touch-target rounded hover:bg-transparent hover:opacity-70', attributes: custom_close_attrs %}<span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}
    </div>
  {% endcapture %}
  {% capture custom_footer %}
    <button type="button" class="w-full px-4 py-2 text-sm bg-interactive text-interactive-text rounded">
      Checkout &mdash; $49.99
    </button>
  {% endcapture %}
  {% capture drawer_content %}
    <ul class="divide-y divide-border">
      <li class="py-3">Cart item 1</li>
      <li class="py-3">Cart item 2</li>
    </ul>
  {% endcapture %}
  {% render 'drawer', id: 'cart-drawer-composed', position: 'right', content: drawer_content, header: custom_header, footer: custom_footer, attributes: 'aria-labelledby="cart-drawer-composed-title"' %}
```


---

<a id="filter-group"></a>
## `filter-group.liquid`

- **Source file:** `snippets/filter-group.liquid`
- **Used by:** `snippets/filter-panel.liquid`

### Overview
Renders one platform-generated collection/search facet, including price ranges
and text, color, or image values. These data-driven controls are internal to
the filter drawer, not independently authored merchant blocks. Native details
keep the group usable without JavaScript.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `filter` | A member of collection.filters or search.filters. @required |


### Usage Example
```liquid
{% for filter in collection.filters %}
    {% render 'filter-group', filter: filter %}
  {% endfor %}
```


---

<a id="filter-panel"></a>
## `filter-panel.liquid`

- **Source file:** `snippets/filter-panel.liquid`
- **Used by:** `sections/main-collection.liquid`, `sections/main-search.liquid`, `snippets/filters.liquid`

### Overview
The filter panel: a native dialog holding the filter groups and their named partial.
As a drawer it slides over the page as a modal. With `sidebar`, the collection page's
filter layout opens it in place on desktop, beside the products, and it stays a drawer on mobile.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `page_type` | 'collection' or 'search'. @required |
| `object` | `resource` | The collection or search drop. @required |
| `string` | `drawer_id` | Stable ID targeted by the captured command buttons. @required |
| `string` | `close_button` | Captured dialog close button block. @required |
| `string` | `show_results_button` | Captured dialog show-results button block. @required |
| `string` | `drawer_submit` | Captured no-JavaScript dialog submit button. @required |
| `boolean` | `[sidebar]` | Let the desktop filter layout open the panel as a sidebar. Default: false. |
| `boolean` | `[start_open]` | With `sidebar`, render the panel already open beside the products on desktop. Default: false. |


### Usage Example
```liquid
{% render 'filter-panel', page_type: 'collection', resource: collection, drawer_id: drawer_id, close_button: close_button, show_results_button: results_button, drawer_submit: drawer_submit, sidebar: true %}
```


---

<a id="filter-value"></a>
## `filter-value.liquid`

- **Source file:** `snippets/filter-value.liquid`
- **Used by:** `snippets/filter-group.liquid`

### Overview
Renders a platform-generated filter checkbox as a text row or visual swatch.
Used by both the visible and the expandable value lists in filter-group.
The generated values are not independently authored block usages.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `filter` | Collection/search filter owning the URL parameter. @required |
| `object` | `value` | A platform filter value. @required |


### Usage Example
```liquid
{% render 'filter-value', filter: filter, value: value %}
```


---

<a id="filters"></a>
## `filters.liquid`

- **Source file:** `snippets/filters.liquid`
- **Used by:** `sections/main-collection.liquid`, `sections/main-search.liquid`

### Overview
Renders the shared collection/search filter toolbar, sort select, active chips,
persistent dialog, and their named partials. Page templates own the form and
capture each independently editable button block before rendering this utility.
Only the dialog's filter-list partial is replaced, so its open state survives.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `page_type` | 'collection' or 'search'. @required |
| `object` | `resource` | The collection or search drop. @required |
| `string` | `drawer_id` | Stable ID targeted by the captured command buttons. @required |
| `string` | `filter_trigger` | Captured button block that opens the dialog. @required |
| `string` | `toolbar_submit` | Captured no-JavaScript toolbar submit button. @required |
| `string` | `close_button` | Captured dialog close button block. @required |
| `string` | `show_results_button` | Captured dialog show-results button block. @required |
| `string` | `drawer_submit` | Captured no-JavaScript dialog submit button. @required |
| `boolean` | `[show_sort]` | Show the sort select (default true). |
| `string` | `[search_terms]` | Sanitized, unescaped search terms; only for search. |
| `boolean` | `[render_panel]` | Render the filter panel here (default true). Pass false and render `filter-panel` yourself to place it elsewhere. |
| `string` | `[toolbar_rules]` | Border utilities for the toolbar row (default `border-y`). The search page passes `border-b` because its query field already rules the top. |


### Usage Example
```liquid
{% capture filter_trigger %}
    {% block 'button', commandfor: 'collection-filter-drawer', command: 'show-modal' %}{{ 'collections.filter' | t }}{% endblock %}
  {% endcapture %}
  {% render 'filters', page_type: 'collection', resource: collection, drawer_id: 'collection-filter-drawer', filter_trigger: filter_trigger, toolbar_submit: submit_button, close_button: close_button, show_results_button: show_results_button, drawer_submit: drawer_submit %}
```


---

<a id="form-field"></a>
## `form-field.liquid`

- **Source file:** `snippets/form-field.liquid`
- **Used by:** `sections/main-activate-account.liquid`, `sections/main-addresses.liquid`, `sections/main-article.liquid`, `sections/main-contact.liquid`, `sections/main-login.liquid`, `sections/main-register.liquid`, `sections/main-reset-password.liquid`

### Overview
One labelled form field in the theme's square, underlined style, with required marking and an inline error tied to
the input through aria-describedby. Used by the contact, comment and newsletter forms.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `type` | 'text', 'email', 'tel' or 'textarea'. @required |
| `string` | `name` | The input name. @required |
| `string` | `id` | A unique input id. @required |
| `string` | `label_key` | Translation key for the label. @required |
| `string` | `[value]` | Prefilled value. |
| `string` | `[autocomplete]` | The autocomplete token. |
| `boolean` | `[required]` | Mark the field as required. |
| `object` | `[errors]` | The form's errors object. |
| `string` | `[error_field]` | The errors key for this field, such as 'email'. |
| `number` | `[char_limit]` | Textarea only: the most characters allowed; shows a live counter and stops typing at the limit. |


### Usage Example
```liquid
{% render 'form-field', type: 'email', name: 'contact[email]', id: 'contact-email', label_key: 'contact.email', required: true, errors: form.errors, error_field: 'email' %}
```


---

<a id="formula-row"></a>
## `formula-row.liquid`

- **Source file:** `snippets/formula-row.liquid`
- **Used by:** `sections/product-formula.liquid`

### Overview
One ingredient row of the What's inside sheet.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `number` | `index` | 1-based position, shown as 01, 02 ... |
| `string` | `name` | Ingredient name |
| `string` | `[dose]` | Dose per serving |
| `string` | `[purpose]` | One plain line on why it is there |
| `string` | `[attributes]` | Theme editor block attributes |



---

<a id="free-shipping-progress"></a>
## `free-shipping-progress.liquid`

- **Source file:** `snippets/free-shipping-progress.liquid`
- **Used by:** `layout/theme.liquid`, `sections/main-cart.liquid`

### Overview
Free-shipping progress for the cart page and drawer. Driven by the merchant's own threshold in Theme settings > Cart,
which must match a real free-shipping rate; it renders nothing when the threshold is 0 or the buyer shops in another
currency (the threshold is set in the store currency, so it would be wrong to convert it here).

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `cart` | The cart. @required |
| `string` | `[class]` | Extra classes for the root. |


### Usage Example
```liquid
{% render 'free-shipping-progress', cart: cart, class: 'mb-6' %}
```


---

<a id="icon-line-arrow"></a>
## `icon-line-arrow.liquid`

- **Source file:** `snippets/icon-line-arrow.liquid`
- **Used by:** `sections/close.liquid`, `sections/footer.liquid`, `sections/main-404.liquid`, `sections/main-account.liquid`, `sections/main-addresses.liquid`, `sections/main-article.liquid`, `sections/main-blog.liquid`, `sections/main-cart.liquid`, `sections/main-collection.liquid`, `sections/main-contact.liquid`, `sections/main-login.liquid`, `sections/main-order.liquid`, `sections/main-product.liquid`, `sections/main-register.liquid`, `sections/main-search.liquid`, `sections/product-faq.liquid`, `sections/quick-view-product.liquid`, `sections/range.liquid`, `blocks/main-menu.liquid`, `blocks/pagination.liquid`, `snippets/listing-pagination.liquid`, `snippets/mobile-nav-drawer.liquid`, `templates/gift_card.liquid`

### Overview
The theme's one arrow: a thin rule with an open arrowhead, matching the product gallery's line arrows.
Inherits currentColor. Callers keep their own rtl:-scale-x-100 wrapper for right-to-left languages.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `[direction]` | 'right' or 'left'. Default: 'right'. |
| `number` | `[length]` | Arrow length in px. Default: 28. |


### Usage Example
```liquid
<span class="inline-flex shrink-0 rtl:-scale-x-100" aria-hidden="true">{% render 'icon-line-arrow', direction: 'left', length: 24 %}</span>
```


---

<a id="import-map"></a>
## `import-map.liquid`

- **Source file:** `snippets/import-map.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Declares the storefront module import map: the external `@shopify/standard-events`
module plus versioned `@theme/*` specifiers for cross-module imports between
assets/*.js files. Internal targets render through asset_url so every dependency
shares Shopify's current `?v=` cache key with direct module scripts.

Render this first in the layout <head> — before content_for_header and before any
`<script type="module">` — because browsers ignore an import map that appears
after the first module script. The spec audit validates the entries in this file
against actual `@theme/*` imports in assets/*.js.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'import-map' %}
```


---

<a id="listing-pagination"></a>
## `listing-pagination.liquid`

- **Source file:** `snippets/listing-pagination.liquid`
- **Used by:** `sections/main-account.liquid`, `sections/main-addresses.liquid`, `sections/main-article.liquid`, `sections/main-blog.liquid`, `sections/main-collection.liquid`, `sections/main-list-collections.liquid`, `sections/main-search.liquid`

### Overview
Spec-sheet pagination for section-based listing pages (collection, search, blog): square previous/next controls
either side of a ruled row of page numbers. Renders nothing for a single page.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `paginate` | The paginate object. @required |


### Usage Example
```liquid
{% render 'listing-pagination', paginate: paginate %}
```


---

<a id="localization-form"></a>
## `localization-form.liquid`

- **Source file:** `snippets/localization-form.liquid`
- **Used by:** `sections/footer.liquid`, `sections/header.liquid`, `snippets/mobile-nav-drawer.liquid`

### Overview
Renders Shopify localization selectors.

Country selection is used as the currency picker because Shopify associates
storefront currency with the active market country.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `boolean` | `[show_country]` | Whether to show the country/currency selector. Default: false. |
| `string` | `id` | Unique ID prefix for form controls. |
| `string` | `[class]` | Classes for the wrapper element. |
| `string` | `[presentation]` | Display mode: 'dropdown' or 'accordion'. Default: 'dropdown'. |
| `boolean` | `[show_labels]` | Whether labels should be visible in the panel. Default: false. |
| `string` | `submit_button` | Caller-captured language-update button with type="submit"; rendered only when the language selector is shown. @required |


### Usage Example
```liquid
{% capture update_button %}
    {% block 'button', type: 'submit', variant: 'button-secondary', class: 'h-11 rounded-button button-inline px-3 text-xs' %}{{ 'localization.update_language' | t }}{% endblock %}
  {% endcapture %}
  {% render 'localization-form', show_country: true, id: 'header-localization', submit_button: update_button %}
```


---

<a id="meta-tags"></a>
## `meta-tags.liquid`

- **Source file:** `snippets/meta-tags.liquid`
- **Used by:** `layout/password.liquid`, `layout/theme.liquid`, `templates/gift_card.liquid`

### Overview
Renders essential meta tags for SEO, Open Graph, Twitter Cards, structured data, and the page title.
Automatically adapts og:type based on the current page type (product, article, or website).
Adds noindex,follow robots directives for search, cart, 404, and tag-filtered collection pages.
Includes favicon from shop brand settings.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'meta-tags' %}
```


---

<a id="mobile-nav-drawer"></a>
## `mobile-nav-drawer.liquid`

- **Source file:** `snippets/mobile-nav-drawer.liquid`
- **Used by:** `blocks/main-menu.liquid`

### Overview
Renders the specialized left-side mobile navigation drawer: a stacked-panel
`<s-mobile-nav>` over the primary menu (up to three levels), the mobile
localization accordion, and the drawer header with contextual back/title
controls for nested panels. Loads `s-mobile-nav.js` at this call site.

Open it from anywhere with `commandfor="mobile-nav-drawer" command="show-modal"`.
The public `main-menu` block renders this snippet with its resolved menu so
desktop and mobile navigation cannot diverge.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `menu` | Primary navigation link list resolved by the main-menu block. |
| `string` | `close_button` | Captured layout-owned close control targeting mobile-nav-drawer. @required |
| `string` | `localization_submit` | Captured layout-owned language submit control forwarded to localization-form. @required |


### Usage Example
```liquid
{%- capture close_attributes -%}aria-label="{{ 'general.close' | t | escape }}"{%- endcapture -%}
  {%- capture mobile_close -%}
    {% block 'button', commandfor: 'mobile-nav-drawer', command: 'close', variant: 'button-ghost', class: 'ms-auto size-touch-target rounded hover:bg-transparent hover:opacity-70', attributes: close_attributes %}<span class="inline-flex items-center justify-center shrink-0 size-5" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}
  {%- endcapture -%}
  {% capture update_button %}{% block 'button', type: 'submit', variant: 'button-secondary', class: 'rounded-button button-inline' %}{{ 'localization.update_language' | t }}{% endblock %}{% endcapture %}
  {% render 'mobile-nav-drawer', menu: menu, close_button: mobile_close, localization_submit: update_button %}
```


---

<a id="notification-host"></a>
## `notification-host.liquid`

- **Source file:** `snippets/notification-host.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Renders the global `<s-notification>` toast host and loads its module. Render
once per layout near the end of `<body>`; components dispatch toast events that
this single host queues and auto-dismisses.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'notification-host' %}
```


---

<a id="pdp-add-button"></a>
## `pdp-add-button.liquid`

- **Source file:** `snippets/pdp-add-button.liquid`
- **Used by:** `sections/main-product.liquid`, `sections/quick-view-product.liquid`

### Overview
Add to cart button for the main product form, shared by the buy buttons block and the sticky bar (which submits the same form through form=).
Sold-out variants render a disabled "Sold out" button; a missing option combination is handled client-side as "Unavailable".

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `variant` | The selected variant. |
| `string` | `form_id` | The product form id. |
| `string` | `[error_id]` | Id of the add-to-cart error message, for aria-describedby. |
| `boolean` | `[compact]` | Smaller button for the sticky bar. |



---

<a id="pdp-collapsible"></a>
## `pdp-collapsible.liquid`

- **Source file:** `snippets/pdp-collapsible.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
One collapsible row from the main product section. Renders nothing when the row has no content, page, or policy.
Used both in the data column and under the media, so both placements share one markup.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `block` | The collapsible block. |



---

<a id="pdp-gift-recipient"></a>
## `pdp-gift-recipient.liquid`

- **Source file:** `snippets/pdp-gift-recipient.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
Gift card recipient form for gift card products (Theme Store requirement). Uses form.email, form.name, form.message and form.send_on.
The fields stay disabled until the visitor opts in, so a normal purchase never sends empty recipient properties.
section-main-product.js toggles the fields and fills the time zone offset Shopify uses to schedule delivery.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `form` | The product form object. |
| `string` | `section_id` | The section id, for unique field ids. |



---

<a id="pdp-media-item"></a>
## `pdp-media-item.liquid`

- **Source file:** `snippets/pdp-media-item.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
One product media plate for the main product gallery: image (optionally opening the zoom dialog), uploaded video, YouTube/Vimeo, or 3D model with View in your space.
Plates are numbered like specimen plates ("01"); the first plate in the list is the lead plate and spans the gallery (CSS :first-child), so moving
a variant's media to the front makes it the lead without re-rendering.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `media` | The product media. |
| `object` | `product` | The product. |
| `number` | `number` | The plate number in product.media order. |
| `string` | `ratio` | natural \| portrait \| square. |
| `boolean` | `[eager]` | Load eagerly with high priority (the first plate only). |
| `boolean` | `[zoom]` | Images open the zoom dialog. |
| `boolean` | `[show_number]` | Show the plate number. |
| `string` | `[sizes]` | Image sizes attribute. |



---

<a id="pdp-pickup"></a>
## `pdp-pickup.liquid`

- **Source file:** `snippets/pdp-pickup.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
Pickup availability for the selected variant (Theme Store requirement). Shows the nearest pickup location's status and pickup time,
and a dialog listing every pickup location with its address. Re-rendered on variant change through the section swap.
Renders nothing when no location offers local pickup for this variant.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `variant` | The selected variant. |
| `object` | `product` | The product. |
| `string` | `section_id` | The section id, for unique ids. |



---

<a id="pdp-selling-plans"></a>
## `pdp-selling-plans.liquid`

- **Source file:** `snippets/pdp-selling-plans.liquid`
- **Used by:** `sections/main-product.liquid`, `sections/spotlight.liquid`

### Overview
Purchase options for products sold with subscription apps: one-time purchase plus each selling plan the variant offers,
as native radios named selling_plan inside the product form, so the choice posts without JavaScript.
Savings appear only when the plan's own price adjustment makes the plan cheaper than the one-time price; nothing is invented.
When the product requires a plan, the one-time option is omitted and the first plan is checked.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `product` | The product. |
| `object` | `variant` | The current variant. |
| `string` | `section_id` | Section ID for unique field IDs. |



---

<a id="pdp-variant-picker"></a>
## `pdp-variant-picker.liquid`

- **Source file:** `snippets/pdp-variant-picker.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
Product option pickers for the main product section: one fieldset per option (separate options, Theme Store requirement).
Styles: swatch (Shopify swatch color or image via snippets/swatch, square to match the brand), cards (photo cards from each
value's variant image, falling back to buttons when a value has no photo), buttons, or dropdown.
Every value carries data-variant-id, the variant that value leads to with the other current selections; values with no
available variant are marked unavailable but stay selectable so visitors can see sold-out combinations.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `product` | The product. |
| `string` | `style` | swatch \| cards \| buttons \| dropdown. |
| `string` | `section_id` | The section id, for unique ids. |



---

<a id="pdp-zoom"></a>
## `pdp-zoom.liquid`

- **Source file:** `snippets/pdp-zoom.liquid`
- **Used by:** `sections/main-product.liquid`

### Overview
Zoom dialog for product images: every image at full size in a vertical scroll, opened at the image the visitor chose.
Native <dialog> (focus trap, Escape to close, focus returns to the opener) driven by section-main-product.js.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `product` | The product. |
| `string` | `section_id` | The section id. |



---

<a id="placeholder-texture"></a>
## `placeholder-texture.liquid`

- **Source file:** `snippets/placeholder-texture.liquid`
- **Used by:** `sections/collection-goals.liquid`, `sections/goals.liquid`, `sections/hero.liquid`, `sections/main-list-collections.liquid`, `sections/main-product.liquid`, `sections/prime.liquid`, `sections/quick-view-product.liquid`, `sections/recover.liquid`, `sections/spotlight.liquid`, `blocks/image.liquid`, `blocks/main-menu.liquid`, `snippets/article-card.liquid`, `snippets/cart-upsell.liquid`, `snippets/product-card-editorial.liquid`

### Overview
Renders a deterministic, theme-colored gradient placeholder for missing images and resources.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `[kind]` | Placeholder context used to vary the gradient composition. Default: 'image'. |
| `number` | `[seed]` | Stable number used to vary the gradient positions. Default: 1. |
| `string` | `[class]` | Additional CSS classes on the wrapper. Full-bleed positioned callers should include aspect-auto. |
| `string` | `[attributes]` | Additional HTML attributes passed through to the wrapper. |
| `string` | `[aria_label]` | Accessible label for the placeholder image. |
| `string` | `[alt]` | Fallback accessible label when aria_label is blank. |


### Usage Example
```liquid
{% render 'placeholder-texture', kind: 'product', seed: forloop.index, class: 'absolute inset-0 aspect-auto', aria_label: product.title %}
```


---

<a id="product-card-editorial"></a>
## `product-card-editorial.liquid`

- **Source file:** `snippets/product-card-editorial.liquid`
- **Used by:** `sections/main-collection.liquid`, `sections/main-search.liquid`, `sections/range.liquid`, `sections/related-products.liquid`, `sections/stacks.liquid`

### Overview
Editorial product card shared by homepage chapters: a 4:5 image, title and an honest price (compare-at shown only when it is really higher).
With no product it renders a placeholder card so empty stores and theme previews still read correctly.
No badges: the theme never claims "bestseller" or urgency.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `[product]` | The product to show. Blank renders a placeholder. |
| `number` | `[index]` | Position, used to vary the placeholder texture. |
| `string` | `[sizes]` | The image sizes attribute. |
| `boolean` | `[show_vendor]` | Show the vendor above the title. |
| `string` | `[class]` | Extra classes for the root. |
| `string` | `[loading]` | Image loading, 'lazy' (default) or 'eager' for cards in the first visible row. |
| `string` | `[fetchpriority]` | Image fetch priority, for the first card of a listing only. |
| `boolean` | `[quick_actions]` | Show the quick view and add to cart buttons over the image. Needs the quick-add-modal host on the page. |
| `string` | `[modal_id]` | Id of the quick view modal host. Default: 'quick-add-modal'. |


### Usage Example
```liquid
{% render 'product-card-editorial', product: product, index: forloop.index, sizes: '(min-width: 768px) 28vw, 78vw' %}
```


---

<a id="quick-add-modal"></a>
## `quick-add-modal.liquid`

- **Source file:** `snippets/quick-add-modal.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Renders the shared quick-add modal shell used by collection product cards.
Product-card buttons target the host element with `commandfor` and the
`--open-product` command; `s-quick-add-modal.js` fetches the product page and
injects the `[data-quick-add-source]` product information region.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `[id]` | Unique id for the quick-add host element. Default: 'quick-add-modal'. |
| `string` | `close_button` | Caller-owned close button markup with its command, translated label, and autofocus. @required |


### Usage Example
```liquid
Template-owned close button
  {% assign qa_id = 'quick-add-modal' %}
  {% assign qa_dialog_id = qa_id | append: '-dialog' %}
  {% capture close_attrs %}aria-label="{{ 'shopify_library.general.close' | t | escape }}"{% endcapture %}
  {% capture qa_close %}{% block 'button', commandfor: qa_dialog_id, command: 'close', variant: 'button-ghost', class: 'size-touch-target rounded hover:bg-transparent hover:opacity-70', autofocus: true, attributes: close_attrs %}<span class="inline-flex size-5 shrink-0 items-center justify-center" aria-hidden="true">{{- 'icon-x.svg' | inline_asset_content -}}</span>{% endblock %}{% endcapture %}
  {% render 'quick-add-modal', id: qa_id, close_button: qa_close %}
```


---

<a id="skip-link"></a>
## `skip-link.liquid`

- **Source file:** `snippets/skip-link.liquid`
- **Used by:** `layout/password.liquid`, `layout/theme.liquid`, `templates/gift_card.liquid`

### Overview
Renders the visually hidden "skip to content" link that becomes visible on
keyboard focus. Render it as the first element inside `<body>` in every layout so
it is the first thing keyboard and screen-reader users reach, and keep a
`#main-content` element on the page as its target.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'skip-link' %}
```


---

<a id="social-icons"></a>
## `social-icons.liquid`

- **Source file:** `snippets/social-icons.liquid`
- **Used by:** `sections/footer.liquid`

### Overview
Social account links from Theme settings > Social media. Renders only the accounts the merchant has filled in, and
nothing at all when none are set. Each link has an accessible name and a 44px target.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `string` | `[class]` | Extra classes for the list. |


### Usage Example
```liquid
{% render 'social-icons', class: 'mt-6' %}
```


---

<a id="sr-announcer"></a>
## `sr-announcer.liquid`

- **Source file:** `snippets/sr-announcer.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Renders the shared `#sr-announcer` polite live region plus the translated cart
feedback strings components read from its `data-*` attributes. Render once per
layout; `live-region.js` clears and re-sets its text so screen readers repeat
identical messages reliably.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'sr-announcer' %}
```


---

<a id="standard-actions-config"></a>
## `standard-actions-config.liquid`

- **Source file:** `snippets/standard-actions-config.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Registers the theme's Standard Actions cart configuration. An inline classic
script starts the standard-actions-override.js module import immediately, then
a one-shot DOMContentLoaded listener configures `Shopify.actions.openCart` and
`Shopify.actions.updateCart` so platform cart mutations use the theme handlers
instead of the full-page fallback.

The layout must render this snippet above content_for_header — the platform
requires the configuration hooks to register first. This is one of the two
audited bootstrap-only DOMContentLoaded exceptions documented in
docs/component-api.md.

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'standard-actions-config' %}
```


---

<a id="swatch"></a>
## `swatch.liquid`

- **Source file:** `snippets/swatch.liquid`
- **Used by:** `blocks/variant-picker.liquid`, `snippets/pdp-variant-picker.liquid`

### Overview
Internal generated variant swatch radio. The variant-picker owns its size and
shape settings and supplies one option value at a time; this is not a public
editor-selectable block. Shopify swatch images use a fixed 96px slot with
96/192-pixel candidates. No nested block invocation is needed.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `swatch` | Shopify swatch drop with optional `.color` and `.image`. @required |
| `string` | `name` | Radio input name. @required |
| `string` | `value` | Radio value and visible accessible label. @required |
| `string` | `size` | Picker-resolved swatch size class. @required |
| `string` | `shape` | Picker-resolved swatch shape class. @required |
| `boolean` | `[selected]` | Pre-select this option value. Default: false. |
| `boolean` | `[disabled]` | Disable the radio. Default: false. |
| `boolean` | `[unavailable]` | Show the unavailable strike and announcement. Default: false. |
| `string` | `[data_variant_id]` | Variant ID consumed by the picker component. |
| `string` | `[class]` | Additional label classes for source customizations. |
| `string` | `[attributes]` | Developer-authored HTML attributes for the label. |


### Usage Example
```liquid
{% render 'swatch', swatch: value.swatch, name: option.name, value: value, size: 'swatch-md', shape: 'rounded-full', selected: value.selected, data_variant_id: value.variant.id %}
```


---

<a id="theme-scripts"></a>
## `theme-scripts.liquid`

- **Source file:** `snippets/theme-scripts.liquid`
- **Used by:** `layout/theme.liquid`

### Overview
Loads the module scripts every page needs: view instrumentation, the initial
page-view dispatch, and the components that appear across templates
(`<s-live-form>`, `<s-localization-dropdown>`). Render once per layout near the
end of `<body>`.

Module scripts are deferred, so document position does not change execution
order relative to the markup they enhance. Component-specific scripts stay at
their own call sites (for example `drawer` renders `s-dialog.js`).

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'theme-scripts' %}
```


---

<a id="theme-styles"></a>
## `theme-styles.liquid`

- **Source file:** `snippets/theme-styles.liquid`
- **Used by:** `layout/password.liquid`, `layout/theme.liquid`, `templates/gift_card.liquid`

### Overview
Emits the inline style block that wires merchant theme settings to CSS custom
properties. Render this from every layout head after the compiled stylesheet so

### Parameters (`@param`)
_Takes no explicit parameters._


### Usage Example
```liquid
{% render 'theme-styles' %}
```


---

<a id="unit-price"></a>
## `unit-price.liquid`

- **Source file:** `snippets/unit-price.liquid`
- **Used by:** `layout/theme.liquid`, `sections/main-cart.liquid`, `sections/main-order.liquid`, `sections/main-product.liquid`, `sections/quick-view-product.liquid`, `sections/spotlight.liquid`, `snippets/product-card-editorial.liquid`

### Overview
Unit price for a variant (for example "₹120 / 100 g"). Renders nothing when the variant has no unit price measurement.
Theme Store: unit prices must appear on product pages, product cards and the cart, and update on variant change.

### Parameters (`@param`)
| Type | Parameter | Description |
|---|---|---|
| `object` | `variant` | The variant whose unit price to show. |
| `string` | `[class]` | Extra classes for the root. |


### Usage Example
```liquid
{% render 'unit-price', variant: product.selected_or_first_available_variant %}
```
