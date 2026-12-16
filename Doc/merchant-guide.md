# Acero Theme — Complete Merchant Help Center Guide

> Publish this guide on your external documentation site (GitBook, Notion, HelpScout, or your brand domain) and set its live URL as `theme_documentation_url` in `config/settings_schema.json`.

---

## 1. Getting Started & Installation
1. In **Shopify Admin → Online Store → Themes**, click **Add theme → Upload zip file** and upload `Acero-1.0.0.zip`.
2. Go to **Settings → General → Brand** to upload your **Logo**, **Favicon**, and **Cover image**.
3. Go to **Content → Menus** to verify **`main-menu`** (up to 3 nested menu levels) and **`footer`**.
4. Open **Online Store → Themes → Customize** to assign products, collections, and photography, then click **Publish**.

## 2. Setting Up Legal Policies & Privacy
1. Open **Shopify Admin → Settings → Policies** and publish your **Privacy policy**, **Refund policy**, **Terms of service**, and **Shipping policy**.
2. Keep **Footer → Show policy links** enabled to display all active policy links sitewide.
3. On Product pages, use a **Collapsible row** block's **Store policy** option to link Shipping and Refund policies beside your Add to Cart section.
4. Configure regional Cookie Banners in **Shopify Admin → Settings → Customer privacy**.

## 3. Global Theme Settings
- **Colors (`color_schemes`):** Customize `scheme-1` (Obsidian), `scheme-2` (Olive), `scheme-3` (Chalk), or create new schemes with Background, Gradient, Secondary surface, Text, Accent, Button, and Button label controls.
- **Fonts:** Choose **Primary font** (`archivo_n4` default) and **Secondary / Heading font** (`archivo_n8` default).
- **Border radius:** Independently set `Sharp`, `Rounded`, or `Pill` styling for Buttons, Cards, and Forms.
- **Motion:** Toggle **Enable animations** (`prefers-reduced-motion` is always respected).
- **Cart:** Set **Free shipping threshold** (`0` hides the bar) and configure **Pairs well with** cart drawer upsells.
- **Social media:** Connect Instagram, TikTok, YouTube, Facebook, X, Pinterest, and Strava links.

## 4. Header, Footer & Predictive Search
- **Header:** Supports Logo & height, background override, returning sticky bar, **Mega menu** panels with preview images & product counts, multi-panel Mobile Navigation drawer, Country/Language selectors, Predictive Search across Products/Collections/Articles/Pages, Customer Accounts (`<shopify-account>`), and live Cart Drawer badge.
- **Footer:** Supports up to 6 blocks (**Brand**, **Menu**, **Newsletter sign-up**, **Text**), animated **Wordmark**, **Hide newsletter on home page**, **Localization**, **Follow on Shop**, **Payment icons**, and **Policy links**.

## 5. Sections & Product Pages
See [`section.md`](./section.md), [`block.md`](./block.md), and [`template.md`](./template.md) for full setting-by-setting details across all 40 sections, 22 blocks, and 22 templates (including Classic & New Customer Accounts, Collection Filters, Quick View, Video Reels, Specification Lists, Comparison Tables, Curated Sets, and Gift Cards).

## 6. Support Policy & Changelog
- **Support Portal:** [https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support](https://nonstop-infotect-pvt-ltd.gitbook.io/nonstop-infotect-pvt-ltd-docs/support-and-diagnostics/support) (Email: `vaibhavlonbale.nonstop@gmail.com` · Web: [nonstopinfotech.com/contact-us](https://www.nonstopinfotech.com/contact-us/))
- **Standard Support Covers:** Built-in setup guidance and bug fixes for unmodified Acero v1.0.0 code across current Chrome, Safari, Firefox, and Edge releases.
- **Outside Standard Support:** Custom Liquid/CSS/JS changes, third-party apps, and store catalog entry.
- **v1.0.0:** Initial Theme Store release by **Nonstop Infotech**.
