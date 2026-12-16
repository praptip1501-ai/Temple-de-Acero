# Welcome to Acero

Welcome to the merchant documentation for **Acero** (version **1.0.0**), crafted by **Nonstop Infotech**.

**Acero** is a modern editorial Shopify Online Store 2.0 theme built with a full sections-everywhere architecture, native `color_scheme_group` support, modular ES module web components, and WCAG-focused accessibility and RTL internationalization.

---

## What This Guide Covers

This manual provides clear instructions for setting up, customizing, and maintaining your **Acero** storefront via the Shopify Theme Editor:

1. **[Merchant Help Center](./merchant-guide.md):** Store prerequisites, ZIP installation, Brand assets, and initial launch checklist.
2. **[Theme Configuration (`config/`)](./config.md):** Master `color_schemes` (**Obsidian**, **Deep Olive**, **Chalk**), typography pairings, border-radius controls, motion preferences, and cart drawer settings.
3. **[Layouts (`layout/`)](./layout.md):** Base shells (`theme.liquid`, `password.liquid`), Predictive Search overlay, Slide-out Cart Drawer, and Quick View modal host.
4. **[Sections & Section Groups (`sections/`)](./section.md):** Full setting-by-setting encyclopedia covering Header, Footer, Hero, Ticker, Sticky Image Story (`prime`), Shop by Goal, Product Slider, Product Spotlight, Comparison Table (`label`), Curated Sets (`stacks`), Parallax Image (`recover`), Newsletter Close, Assurance Strip, and all Product specification sections.
5. **[Templates (`templates/`)](./template.md):** Product spec sheet, Collection & Search grids, Collections List views, Cart, Blog & Articles, Contact, Password, 404, Gift Card, and all 7 classic Customer Account templates.
6. **[Theme Blocks (`blocks/`)](./block.md):** Reusable OS 2.0 block primitives (`main-menu`, `variant-picker`, `predictive-search`, `card`, `price`, `quantity-selector`, etc.).
7. **[Snippets (`snippets/`)](./snippet.md):** Shared Liquid helpers, parameter contracts, and commerce utilities.
8. **[Assets (`assets/`)](./asset.md):** ES modules (`<s-*>`, `section-*.js`), scoped CSS stylesheets, and inline SVG icon library.
9. **[Locales & RTL Support (`locales/`)](./locale.md):** Storefront & schema translations across 35 languages and bidirectional RTL layout rules.
10. **[Privacy Policy & Store Policies](./privacy-and-policies.md):** Setting up Privacy Policy, Refund Policy, Shipping Policy, Terms of Service, Cookies, and Marketing Consent in Shopify Admin.
11. **[Troubleshooting & Merchant FAQ](./troubleshooting-and-faq.md):** Quick solutions for common setup and Theme Editor questions.
12. **[Support Portal](./support.md):** Direct merchant assistance, required ticket details, contact options, and support scope.

---

## Quick-Start Route

If you are setting up your store for the first time, follow this recommended sequence:

1. **Step 1: Review Color Schemes & Global Settings**
   In your Shopify Admin, go to **Online Store → Themes → Customize**. Open **Theme settings** (gear icon) and review your **Color schemes** (`scheme-1` Obsidian, `scheme-2` Deep Olive, `scheme-3` Chalk), **Fonts**, **Border radius**, and **Cart** settings.
2. **Step 2: Upload Brand Assets & Policies**
   Go to **Settings → Brand** to upload your store **Logo**, **Favicon**, and **Cover image**, then publish your store legal pages in **Shopify Admin → Settings → Policies**.
3. **Step 3: Build Navigation Menus**
   Go to **Content → Menus** to organize your `main-menu` (up to 3 levels, with automatic 2-level Mega menu previews) and `footer` link list before configuring the Header and Footer.
4. **Step 4: Curate Homepage Chapters**
   Populate **Hero**, **Sticky image story (`prime`)**, **Shop by goal**, **Product slider**, **Product spotlight**, and **Curated sets** with your own collections, products, and photography.
5. **Step 5: Test Product, Search & Cart Flow**
   Preview a live product page, test variant pickers and pickup availability, verify predictive search results across products/collections/articles/pages, and test adding items into the Cart Drawer.

---

## Official Theme Details

* **Theme Name:** Acero
* **Version:** 1.0.0
* **Architecture:** Shopify Online Store 2.0 (Native JSON templates throughout)
* **Author:** Nonstop Infotech
* **Support Contact:** `vaibhavlonbale.nonstop@gmail.com`
* **Online Documentation:** [https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs](https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs)
* **Support Portal:** [https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support](https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support)
* **Contact Page:** [https://www.nonstopinfotech.com/contact-us/](https://www.nonstopinfotech.com/contact-us/)
