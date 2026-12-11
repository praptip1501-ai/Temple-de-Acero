# **Acero Theme Documentation (v1.0.0)**

Welcome to **Acero**, a modern editorial Online Store 2.0 theme built with full section-everywhere architecture, native color schemes, fast progressive enhancement, and WCAG-focused accessibility.

IMPORTANT

**For Theme Submission:** Publish this documentation on a publicly accessible web page (e.g., GitBook, Notion, Help Center, or a dedicated storefront/docs page), then replace `theme_documentation_url` and `theme_support_url` in `config/settings_schema.json` with your live URLs before running `shopify theme package` for final upload.

---

## **1\. Getting Started & Installation**

### **Installing the Theme ZIP**

1. In your Shopify Admin, go to **Online Store → Themes**.  
2. Click **Add theme → Upload zip file**.  
3. Select your packaged `Acero-1.0.0.zip` file.  
4. Click **Customize** to configure branding, colors, menus, and homepage sections before clicking **Publish**.

### **Initial Setup Checklist**

1. Go to **Settings → Brand** in Shopify Admin to upload your store **Logo**, **Favicon**, and **Cover image** (used automatically as fallbacks in Header, Footer, and Password pages).  
2. Go to **Online Store → Menus** to verify your **Main menu** (`main-menu`) and **Footer** (`footer`) link lists.  
3. Open **Online Store → Themes → Customize** and configure your **Theme settings** (Color schemes, Typography, Border radius, Cart, and Social links).  
4. Populate your homepage sections with your own products, collections, images, and copy.

---

## **2\. Global Theme Settings**

Access global settings by clicking the **Theme settings** gear icon in the left sidebar of the Theme Editor.

### **Colors (`color_scheme_group`)**

Acero uses Shopify's native `color_scheme_group` (`color_schemes`) so you can customize existing schemes or add new schemes and apply them cleanly to individual sections:

* **Scheme 1 (Obsidian default):** Deep charcoal background (`#1D2422`), warm chalk text (`#F0F0E7`), olive secondary background (`#343D34`), and citron accent/buttons (`#CFD58A`).  
* **Scheme 2 (Deep Olive default):** Olive background (`#343D34`) with chalk text and citron accent.  
* **Scheme 3 (Chalk default):** Warm chalk background (`#F0F0E7`) with dark ink text and buttons (`#1D2422`).  
* Each scheme supports **Background**, **Background gradient**, **Secondary background**, **Text**, **Accent**, **Buttons**, and **Button label** roles.

### **Fonts**

* **Primary font** (`type_primary_font`, default `archivo_n4`) — Applied to body copy, interface controls, and labels.  
* **Secondary / Heading font** (`type_heading_font`, default `archivo_n8`) — Applied to editorial headlines, numerals, and chapter headings.  
* Uses `font-display: swap` to prevent invisible text while loading.

### **Border Radius**

Adjust corner geometry independently across three surface groups (`Sharp`, `Rounded`, or `Pill` — cards cap at a readable editorial radius):

* **Buttons** (`border_radius_buttons`)  
* **Cards** (`border_radius_cards`)  
* **Forms** (`border_radius_forms`)

### **Motion**

* **Enable animations** (`animations_enabled`): Toggles entrance reveals and the continuous ticker loop. Automatically respects visitors' operating-system **Reduced Motion** (`prefers-reduced-motion: reduce`) preference even when enabled.

### **Cart & Upsells**

* **Free shipping threshold** (`free_shipping_threshold`): Enter your store's free-shipping minimum (in store currency) to display a live progress bar in both the cart page and slide-out cart drawer. Leave `0` to hide it.  
* **Pairs well with (Cart drawer suggestions):**  
  * **Show suggestions in the cart drawer** (`cart_upsell_enabled`)  
  * **Heading** (`cart_upsell_heading`, defaults to *"Pairs well with"*)  
  * **Suggested products** (`cart_upsell_collection`) — Items already in the shopper's cart are automatically skipped.  
  * **Products to show** (`cart_upsell_limit`, `2`–`10`)

### **Social Media**

Connect full profile URLs for **Instagram**, **TikTok**, **YouTube**, **Facebook**, **X (Twitter)**, **Pinterest**, and **Strava**. Enabled links automatically render in the Footer **Brand** block.

---

## **3\. Header, Navigation & Overlays**

### **Header (`sections/header.liquid`)**

Rendered inside Shopify's **Header** section group (`sections/header-group.json`), allowing merchants to add, remove, or reorder header sections.

* **Logo & height**: Pick a custom logo image (`20px`–`100px`), falling back to `shop.brand.logo` or plain shop name text.  
* **Background color**: Optional override for the header bar.  
* **Sticky returning header**: Smoothly reveals when scrolling up without covering top sticky section headings.  
* **Customer accounts**: Automatically integrates Shopify's `<shopify-account>` component when customer accounts are enabled, alongside full classic customer templates (`templates/customers/*`).

### **Main Menu (`blocks/main-menu.liquid`)**

* Supports up to **3 nested menu levels**.  
* **Mega menu** (`mega_menu`): Automatically renders two-level dropdowns as full-width editorial panels with numbered rows, collection product counts, and hover/focus preview images.  
* **Mobile navigation drawer**: Multi-panel slide navigation drawer with focus management, RTL directional support, and mobile currency/language selectors.  
* Typography style, text color, and dropdown background color are configurable directly on the menu block.

### **Predictive Search & Cart Drawer (`layout/theme.liquid`)**

* **Predictive search modal**: Opens from the header search button. Implements the WAI-ARIA combobox keyboard pattern (`ArrowUp`, `ArrowDown`, `Home`, `End`, `Enter`, `Escape`) and surfaces matching **Products**, **Collections**, **Journal articles**, and **Pages**, plus quick-browse collection links before typing.  
* **Slide-out Cart Drawer**: Live partial updates via `<s-cart>`, quantity \+/- controls, unit pricing display, free-shipping progress bar, selective item checkout toggles (`Not in this order`), discount code application, order notes, upsell suggestions, and Shop Pay / accelerated checkout support.

---

## **4\. Footer (`sections/footer.liquid`)**

Rendered in the **Footer** section group (`sections/footer-group.json`), supporting up to **6 blocks**:

* **Brand** (`brand`): Logo (fallback to brand logo), short description, and social icon links.  
* **Menu** (`menu`): Column heading and `link_list` selector.  
* **Newsletter** (`newsletter`): Email sign-up form tagged `newsletter` (optional `Hide newsletter on home page` setting avoids duplicating the homepage Newsletter Close section).  
* **Text** (`text`): Free-form heading and richtext column.  
* **Footer Base Settings**:  
  * **Wordmark**: Giant animated letter-by-letter brand wordmark (`show_wordmark` / `wordmark_text`, defaulting to store name).  
  * **Region & language selector** (`show_localization`)  
  * **Enable Follow on Shop** (`enable_follow_on_shop`)  
  * **Payment icons** (`show_payment_icons`) & **Store policies** (`show_policies`)

---

## **5\. Homepage & Editorial Sections**

Sections can be added, reordered, or removed on any JSON template:

| Section | Purpose & Key Settings | Blocks |
| ----- | ----- | ----- |
| **Hero** (`hero`) | Full-bleed responsive desktop \+ mobile image banner (`Medium`, `Large`, `Full screen`), overlay opacity (`hero__scrim`), content alignment, color scheme, optional timestamp/index, and next-chapter jump link. Uses `<h1>` automatically when placed first. | Heading, Text, Buttons (up to 2 links), `@app` |
| **Ticker** (`ticker`) | Continuous horizontal highlight strip (`Horizon line`, `Citron`, or `Olive` scheme) with adjustable loop duration (`20s`–`120s`), separator character, and an accessible pause/play toggle (automatically pauses on hover/focus or reduced motion). | Item (text \+ optional link) |
| **Sticky Image Story** (`prime`) | Editorial two-column layout with a sticky image (`Start` or `End`) alongside numbered steps. Desktop hover swaps the image when per-step **Image on hover** is assigned. | Step, Button |
| **Shop by Goal / Category** (`goals`) | Four-tile asymmetric grid (first tile highlighted larger on desktop) with automatic gradient scrims tuned to the selected color scheme, optional product counts, and focal-point preservation. | Goal (collection, custom image, title, short text) |
| **Goal Navigator** (`collection-goals`) | Navigation strip for `collection`, `search`, and `blog` templates that highlights the active collection (`Now viewing`) and optionally links to all products. | Goal (collection, image, title, label) |
| **Product Slider** (`range`) | Horizontal scrolling product track with scroll-progress line, arrow controls, `View all` link, configurable count (`2`–`12`), and optional vendor display. | Settings-driven |
| **Product Spotlight** (`spotlight`) | Single featured product showcase with sticky media frame, optional secondary image detail inset, variant dropdown, selling-plan selector, dynamic checkout buttons, live unit pricing, error reporting, and custom spec rows. | Title, Price, Variant picker, Buy buttons, Description, Spec row, Text, Custom Liquid, `@app` |
| **Comparison Table** (`label`) | High-contrast specification or feature comparison panel (`First column` vs optional `Second column`), highlighted rows, subheading, and footnote. | Row (label, first value, second value, emphasize toggle) |
| **Curated Sets** (`stacks`) | Group up to 3 complementary products per card with combined pricing and one-tap **Add stack** to cart functionality. | Stack (title, description, up to 3 products) |
| **Parallax Image** (`recover`) | Full-bleed atmospheric image banner (`Medium`, `Large`, `Full screen`) with adjustable dark/surface scrim and color scheme. | Heading, Text, Button |
| **Newsletter Close** (`close`) | Closing newsletter sign-up chapter with optional timestamp/index and customer marketing consent form. | Settings-driven |
| **Assurance Strip** (`assurance`) | Up to 4 store guarantees/highlights with built-in icons (`Delivery`, `Returns`, `Secure`, `Tested`, `Natural`, `Check`, `None`). | Promise |
| **Custom Liquid** (`custom-liquid`) | Custom Liquid/HTML embed area with configurable color scheme, vertical padding, and container width (`Page width` or `Full width`). | Settings-driven |

---

## **6\. Product Page & Product Spec Sections**

### **Main Product (`sections/main-product.liquid`)**

Built as a sticky two-column specification sheet with full variant and commerce support:

* **Media Gallery:** `Slider with thumbnails` (thumbnails `Below` or `Left` of main image) or `Stacked grid`; supports **Natural (no cropping)**, **Portrait (4:5)**, and **Square** ratios, optional plate numbers, fullscreen zoom dialog, native/external video playback, and 3D models (`View in your space`).  
* **Variant Picker Block (`variant_picker`):** Supports **Photo cards** (falls back cleanly to pills if a variant lacks an image), **Swatches** (Shopify color/image swatches), **Buttons**, or **Dropdown**. Separate option fieldsets keep all available/sold-out combinations inspectable.  
* **Buy Buttons Block (`buy_buttons`):** Quantity selector respecting variant `min`/`max`/`increment` rules across variant changes, **Dynamic checkout buttons**, **Shop Pay Installments** (`payment_terms`), **Selling Plans / Subscriptions**, and **Gift Card Recipient Form** (`email`, `name`, `message`, `send_on`).  
* **Pickup Availability Block (`pickup`):** Shows nearest pickup location stock status and opens a full store-locations modal dialog; refreshes automatically on variant change.  
* **Sticky Add-to-Cart Bar (`show_sticky`):** Appears when scrolling past the main buy form; live-updates variant image, price, and availability.  
* **Content & Spec Blocks:** Vendor, Title (with optional Product Type eyebrow), Price \+ Compare-at \+ Unit price, Description, **Facts panel** (`nutrition`, supports plain text `Label | Value` rows or metafield binding), **Specification row** (`spec`), **Collapsible row** (`collapsible`, placeable in either the info column or under the gallery, with optional store `Shipping` / `Refund` policy summary), **Video reel** (up to 6 portrait clips), **Text**, **Custom Liquid**, and `@app` blocks.

### **Product Template Companion Sections**

* **Specification List** (`product-formula`, product template): Numbered specification sheet populated by product metafields (`Name | Value | Note`) or blocks.  
* **In Use Editorial** (`product-editorial`, product template): Full-bleed lifestyle banner using a connected image or automatically falling back to the product's third gallery image.  
* **Highlights Timeline** (`product-timing`, product template): Multi-step timeline where individual moments automatically highlight based on matching `product.tags` or `product.type` (case-insensitive), optionally hiding when unmatched.  
* **Questions / FAQ** (`product-faq`): Two-column accordion list with optional contact CTA (works on Product pages, Contact pages, and standard Pages).  
* **Related Products** (`related-products`): Lazy-loaded product recommendations (`Related` or `Complementary`) with quick-view / quick-add controls.  
* **Quick View (`quick-view-product` via `product.quick-view.json`):** Modal quick-shop dialog supporting vendor, title, price, unit price, variant selector, and add-to-cart feedback.

---

## **7\. Collections, Search, Blog, Pages & Customer Accounts**

* **Collection (`main-collection`):** Filterable and sortable grid (`2`, `3`, or `4` desktop columns) using Shopify's Search & Discovery storefront filters (`Sidebar, starts closed`, `Sidebar, starts open`, or `Slide-out panel`), quick view/add toggles, and responsive mobile drawer filtering.  
* **Collections List (`main-list-collections` \+ `collections-banner`):** Shopper-switchable `Grid`, `List`, and `Large` layouts (preference saved locally on the device).  
* **Search (`main-search`):** Full-page search results supporting faceted filtering, sorting, product cards, and separate article/page result listings.  
* **Blog & Articles (`main-blog`, `main-article`):** Topic tag filtering, optional lead featured story layout, author/excerpt toggles, empty-state category cards, full comment form with moderation notices, and next/previous story navigation.  
* **Contact (`main-contact`):** Split form \+ visual statement panel, optional phone & order number fields, radio topic selector, live textarea character counter, store location chip (`shop.address`), and `shop.email` link.  
* **Password (`main-password`):** Customizable coming-soon view with newsletter sign-up form and accessible password-entry modal.  
* **404 (`main-404`):** Custom image or animated geometric datum illustration with back-to-store link.  
* **Gift Card (`templates/gift_card.liquid`):** Print-friendly gift card view with live balance, QR code, Apple Wallet pass badge support, and copyable redemption code.  
* **Customer Accounts (`templates/customers/*`):** Full classic templates styled to match the editorial system (`login` with `#recover` password toggle, `register`, `account` order history, `order` breakdown with unit prices & fulfillment tracking, `addresses` add/edit/delete management, `activate_account`, and `reset_password`), plus `<shopify-account>` support in the header.

---

## **8\. Accessibility, Performance & Internationalization**

* **Keyboard & Screen Readers:** Global `#sr-announcer` live announcements, skip-to-content link, trapped/focus-managed `<dialog>` drawers and modals, explicit `:focus-visible` outlines (including `:has(a:focus-visible)` outlines on stretched product/article/collection cards), and accessible target sizes (`≥ 44px` / `size-touch-target`).  
* **Right-to-Left (RTL) Support:** Reads `request.locale.direction` dynamically; uses CSS logical properties (`margin-inline`, `padding-inline`, `inset-inline`), RTL-flipped directional arrows, `<bdi>`\-wrapped monetary values, and RTL-aware ticker/underline rules.  
* **Performance:** Eager LCP priority hints on above-the-fold hero/lead media, lazy offscreen sections (`content-visibility: auto`), ES module architecture with `<script type="importmap">`, and Section Rendering / Partial Rendering updates without full page reloads.

---

## **9\. Support Policy & Changelog**

### **What Theme Support Covers**

* Questions about configuring built-in theme sections, settings, and layouts  
* Bug fixes for default theme functionality across currently supported browsers (latest Chrome, Safari, Firefox, Edge, iOS Safari, and Android Chrome)

### **Outside Standard Theme Support**

* Custom Liquid/CSS/JavaScript modifications or bespoke design work  
* Third-party app integration issues or storefront data/product catalog setup

### **Changelog**

* **v1.0.0** — Initial Shopify Theme Store release with `color_scheme_group` support, section groups, full product specification sections, predictive search (products, collections, articles, pages), classic \+ New Customer Accounts support, RTL localization across 35 languages, and accessibility/performance polish.

