# Privacy Policy & Store Policies (`policies-and-privacy`)

Shopify Online Store 2.0 themes **do not** store static legal pages as theme files. Merchants manage all legal copy inside **Shopify Admin → Settings → Policies**, and Acero surfaces those policies dynamically via `shop.policies`.

---

## 1. Privacy Policy
- Configured in **Shopify Admin → Settings → Policies → Privacy policy**.
- Exposed automatically in `shop.policies` and rendered in **Footer → Store policies (`show_policies`)** inside [`sections/footer.liquid`](./section.md#footer).
- Regional cookie banners and visitor consent states are configured in **Shopify Admin → Settings → Customer privacy**; theme events dispatch exclusively through `@shopify/standard-events` so Shopify enforces consent choices automatically.

---

## 2. Refund & Return Policy
- Configured in **Shopify Admin → Settings → Policies → Return and refund policy**.
- Surfaced automatically in:
  1. **Footer policy navigation** (`shop.policies`).
  2. **Product Page Collapsible Row** ([`snippets/pdp-collapsible.liquid`](./snippet.md#pdp-collapsible)) when `Store policy` is set to `Refund policy` or `Shipping and refund policies`, displaying a plain summary + a link to `shop.refund_policy.url`.

---

## 3. Shipping Policy & Free Shipping Threshold
- Configured in **Shopify Admin → Settings → Policies → Shipping policy**.
- Surfaced automatically in the Footer (`shop.policies`) and PDP collapsible policy rows (`Shipping policy` / `Shipping and refund policies`).
- Free shipping progress bar thresholds are configured cleanly per store in **Theme settings → Cart → Free shipping threshold** ([`snippets/free-shipping-progress.liquid`](./snippet.md#free-shipping-progress)).

---

## 4. Terms of Service & Customer Marketing Consent
- **Terms of Service:** Managed in **Shopify Admin → Settings → Policies → Terms of service** and linked automatically in Footer policies.
- **Newsletter Consent:** Newsletter forms in [`sections/footer.liquid`](./section.md#footer), [`sections/close.liquid`](./section.md#close), and [`sections/main-password.liquid`](./section.md#main-password) submit native `{% form 'customer' %}` sign-ups tagged `newsletter` alongside `{{ 'newsletter.consent' | t }}`.

---

## 5. Theme Store Policy & URL Rules (`config/settings_schema.json`)
- Zero hardcoded designer backlinks or external trackers exist in the theme.
- Before submitting to the Shopify Theme Store, `theme_info` requires a live external `theme_documentation_url` and **either** `theme_support_url` **or** `theme_support_email` (never both simultaneously), hosted outside any private Git repository.
