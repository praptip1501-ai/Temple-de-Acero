# Acero Theme Documentation (`Doc/`)

Every folder and concern in the **Acero** Shopify Online Store 2.0 theme has its own dedicated, full-detail reference file inside `Doc/`:

| Document | Covers |
|---|---|
| [`layout.md`](./layout.md) | `layout/` — Complete details for `theme.liquid` and `password.liquid` (head stack, overlays, predictive search, cart drawer) |
| [`config.md`](./config.md) | `config/` — `settings_schema.json`, `settings_data.json` (`color_schemes`), and `styles.css` `@theme` tokens |
| [`template.md`](./template.md) | `templates/` — All **22** templates (`index`, `product`, `collection`, `search`, `cart`, `blog`, `article`, `page*`, `gift_card`, `customers/*`) |
| [`section.md`](./section.md) | `sections/` — All **40** `.liquid` sections + `header-group.json` & `footer-group.json` with every setting, option, block, and preset |
| [`block.md`](./block.md) | `blocks/` — All **22** reusable theme blocks with parameters, schema settings, and examples |
| [`snippet.md`](./snippet.md) | `snippets/` — All **45** Liquid helpers with parameters, callers, and examples |
| [`asset.md`](./asset.md) | `assets/` — All **40** JS modules, **24** CSS stylesheets, and **28** inline SVG icons |
| [`locale.md`](./locale.md) | `locales/` — All **35** storefront & **22** schema translation files plus RTL layout architecture |
| [`privacy-and-policies.md`](./privacy-and-policies.md) | Store Legal Policies (`shop.policies`), Privacy Policy, Refund Policy, Shipping Policy, Terms, Cookies & Customer Consent |
| [`merchant-guide.md`](./merchant-guide.md) | Complete publish-ready Merchant Help Center documentation for `theme_documentation_url` |

> **Packaging Note:** `shopify theme package` automatically excludes `Doc/`, keeping `Acero-1.0.0.zip` compliant with Shopify Theme Store folder rules.
