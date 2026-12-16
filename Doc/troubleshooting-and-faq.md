# Troubleshooting & Merchant FAQ

Common setup questions and quick solutions for the **Acero** Shopify theme.

---

## Homepage & Images

### Why do cards or hero panels show placeholder textures after installation?
Acero ships with neutral placeholder compositions so your storefront installs cleanly without broken store-specific URLs. Open **Online Store → Themes → Customize** to upload your own photography and assign your store collections and products in **Hero**, **Sticky image story (`prime`)**, **Shop by goal**, **Product slider**, **Product spotlight**, and **Curated sets**.

### Images appear cropped on desktop when viewing products
In the **Product information** section (`main-product`), set **Media ratio** to **`Natural (no cropping)`** if you want full uncropped proportions instead of `Portrait (4:5)` or `Square`. Focal points configured inside Shopify Files / the image picker are respected across cropped layouts.

---

## Navigation, Search & Filters

### How do I enable the Mega Menu?
Open **Header → Main menu**, check **Enable mega menu**, and organize your `main-menu` navigation with two nested levels (top-level link → second-level collection links). Menus with three nested levels automatically display multi-column dropdowns instead.

### Filters don't appear on Collection or Search pages
Storefront filters are powered by Shopify's **Search & Discovery** app. Install and configure filters in **Apps → Search & Discovery → Filters**, and ensure **Enable filtering** is checked inside **Collection** or **Search results** in the Theme Editor.

---

## Cart, Pricing & Store Policies

### Why is the Free Shipping Progress bar hidden?
In **Theme settings → Cart**, **Free shipping threshold** defaults to `0` (hidden). Enter a threshold greater than `0` in your store currency (matching an active shipping rate) to reveal the progress bar in the cart drawer and `/cart` page.

### Why don't Privacy Policy / Refund Policy links appear in the Footer?
Acero displays store legal policies configured in **Shopify Admin → Settings → Policies**. Once saved there, enable **Footer → Show policy links** (`show_policies`) and choose policy summaries inside **Product information → Collapsible row → Store policy**.

### Animations are turned off even though `Enable animations` is checked
Acero automatically respects visitors' operating system **Reduced Motion** accessibility setting (`prefers-reduced-motion: reduce`), pausing scroll reveals and the ticker marquee whenever enabled on the shopper's device.

---

## Still Stuck?
Visit the **[Support Portal](./support.md)** (`https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support`) or reach us directly at `vaibhavlonbale.nonstop@gmail.com`.
