# Theme Configuration (`config/`)

Complete technical reference for all **3 files** in `config/`: `settings_schema.json`, `settings_data.json`, and `styles.css`.

## Table of Contents
- [`config/settings_schema.json`](#settings-schema-json)
- [`config/settings_data.json`](#settings-data-json)
- [`config/styles.css`](#styles-css)

---

<a id="settings-schema-json"></a>
## 1. `config/settings_schema.json`

### Theme Info Metadata (`theme_info`)
| Key | Current Value | Requirement Notes |
|---|---|---|
| `theme_name` | `Acero` | Theme name shown in Shopify Admin |
| `theme_version` | `1.0.0` | Semantic version used by `shopify theme package` |
| `theme_author` | `Nonstop Infotech` | Developer / studio name |
| `theme_documentation_url` | `https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs` | Required public Help Center URL (host externally outside private repos) |
| `theme_support_url` | `https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support` | Required public merchant support contact URL (or use `theme_support_email`, never both) |

### Global Theme Editor Settings Panels

#### Colors

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `color_schemes` | — | `color_scheme_group` | — | — |


#### Fonts

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `type_primary_font` | Primary font | `font_picker` | `archivo_n4` | — |
| `type_heading_font` | Secondary font | `font_picker` | `archivo_n8` | — |


#### Border radius

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `border_radius_buttons` | Buttons | `select` | `sharp` | Options: `sharp` (Sharp), `rounded` (Rounded), `pill` (Pill) |
| `border_radius_cards` | Cards | `select` | `sharp` | Options: `sharp` (Sharp), `rounded` (Rounded), `pill` (Pill) |
| `border_radius_forms` | Forms | `select` | `sharp` | Options: `sharp` (Sharp), `rounded` (Rounded), `pill` (Pill) |


#### Motion

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `animations_enabled` | Enable animations | `checkbox` | `true` | Turn off to stop all movement, including the ticker and entrance effects. Visitors who ask their device for reduced motion never see animation. |


#### Cart

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| `free_shipping_threshold` | Free shipping threshold | `number` | `0` | In your store currency. Shows a progress bar in the cart. Set it to match a free shipping rate you actually offer, or leave 0 to hide it. |
| — | **Pairs well with** | `header` | — | Group divider |
| `cart_upsell_enabled` | Show suggestions in the cart drawer | `checkbox` | `true` | — |
| `cart_upsell_heading` | Heading | `text` | — | Leave blank to use “Pairs well with”. |
| `cart_upsell_collection` | Suggested products | `collection` | — | Products from this collection are suggested in the cart drawer. Items already in the cart are skipped. |
| `cart_upsell_limit` | Products to show | `range` | `6` | Range: `2`–`10` (step `1`) |


#### Social media

| ID | Label | Type | Default | Notes / Options |
|---|---|---|---|---|
| — | **Accounts** | `header` | — | Group divider |
| `social_instagram_link` | Instagram | `text` | — | — |
| `social_tiktok_link` | TikTok | `text` | — | — |
| `social_youtube_link` | YouTube | `text` | — | — |
| `social_facebook_link` | Facebook | `text` | — | — |
| `social_x_link` | X (Twitter) | `text` | — | — |
| `social_pinterest_link` | Pinterest | `text` | — | — |
| `social_strava_link` | Strava | `text` | — | — |

---

<a id="settings-data-json"></a>
## 2. `config/settings_data.json`

Active default merchant preset (`current`).

### Default Color Schemes (`color_schemes`)
| Scheme ID | Background | Secondary Background | Text | Accent | Button | Button Label |
|---|---|---|---|---|---|---|
| `scheme-1` | `#1D2422` | `#343D34` | `#F0F0E7` | `#CFD58A` | `#CFD58A` | `#1D2422` |
| `scheme-2` | `#343D34` | `#1D2422` | `#F0F0E7` | `#CFD58A` | `#CFD58A` | `#1D2422` |
| `scheme-3` | `#F0F0E7` | `#E2E2D8` | `#1D2422` | `#1D2422` | `#1D2422` | `#F0F0E7` |

### Active Default Settings
| Key | Value |
|---|---|
| `type_primary_font` | `"archivo_n4"` |
| `type_heading_font` | `"archivo_n8"` |
| `border_radius_buttons` | `"sharp"` |
| `border_radius_cards` | `"sharp"` |
| `border_radius_forms` | `"sharp"` |
---

<a id="styles-css"></a>
## 3. `config/styles.css`

Tailwind CSS v4 source stylesheet scanning `../assets/*.js`, `../blocks/**/*.liquid`, `../snippets/**/*.liquid`, `../templates/**/*.liquid`, `../layout/**/*.liquid`, and `../sections/**/*.liquid`, compiled into `assets/styles.min.css`.

### Base `@theme` Design Tokens
| Token | Default Value |
|---|---|
| `--color-surface` | `#1D2422` |
| `--color-surface-secondary` | `#343D34` |
| `--color-on-surface` | `#F0F0E7` |
| `--color-on-surface-secondary` | `#B6BFB4` |
| `--color-border` | `#7D8A82` |
| `--color-accent` | `#CFD58A` |
| `--color-interactive` | `#CFD58A` |
| `--color-interactive-text` | `#000000` |
| `--color-button-primary` | `var(--color-interactive)` |
| `--color-button-primary-text` | `var(--color-interactive-text)` |
| `--color-button-secondary` | `var(--color-surface-secondary)` |
| `--color-button-secondary-text` | `var(--color-on-surface)` |
| `--color-button-outline-border` | `var(--color-interactive)` |
| `--color-button-outline-text` | `var(--color-interactive)` |
| `--color-sale` | `#F0A08C` |
| `--color-compare` | `#B6BFB4` |
| `--color-success` | `#8FD1A8` |
| `--color-warning` | `#d97706` |
| `--color-warning-text` | `#171717` |
| `--color-critical` | `#F2998C` |
| `--color-info` | `#A9C2EC` |
| `--color-overlay` | `rgb(0 0 0 / 0.95)` |
| `--color-overlay-strong` | `rgb(0 0 0 / 0.7)` |
| `--color-overlay-subtle` | `rgb(0 0 0 / 0.5)` |
| `--radius-sm` | `0.25rem` |
| `--radius` | `0.5rem` |
| `--radius-lg` | `0.75rem` |
| `--radius-button` | `0` |
| `--radius-card` | `0` |
| `--radius-input` | `0` |
| `--font-body` | `system-ui, -apple-system, sans-serif` |
| `--font-heading` | `system-ui, -apple-system, sans-serif` |
| `--font-heading-weight` | `800` |
| `--ease-ui` | `cubic-bezier(0.16, 1, 0.3, 1)` |
| `--ease-drawer` | `cubic-bezier(0.32, 0.72, 0, 1)` |
| `--ease-drawer-out` | `cubic-bezier(1, 0, 0.68, 0.28)` |
| `--default-transition-timing-function` | `var(--ease-ui)` |
| `--spacing-page` | `112.5rem` |
| `--spacing-margin` | `max(1rem, var(--safe-area-inset-inline))` |
| `--spacing-touch-target` | `2.75rem` |
| `--spacing-dialog-max-height` | `85dvh` |
| `--spacing-hero` | `60dvh` |
| `--spacing-drawer-width` | `480px` |
| `--spacing-notification-width` | `min(     400px,     calc(100vw - max(1.5rem, var(--safe-area-inset-inline)) - max(1.5rem, var(--safe-area-inset-inline)))   )` |
| `--shadow` | `none` |
| `--shadow-lg` | `none` |
| `--shadow-xl` | `none` |
| `--aspect-landscape` | `16/9` |
