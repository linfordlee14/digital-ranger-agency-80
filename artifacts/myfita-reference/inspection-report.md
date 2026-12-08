# MyFita public-site inspection

**Inspection date:** 16 November 2026
**Scope:** Public, unauthenticated visitor inspection of `https://www.myfita.com/` at desktop (1440 × 1000) and mobile (390 × 844) viewports. No account was created, and no enquiry, order, save, feedback, report, call, WhatsApp message, or form submission was made.

## Evidence labels

- **Verified observation** — directly visible in the public website during this inspection.
- **Reasonable interpretation** — a conclusion drawn from visible interface language or public help content; it is not a claim that a private workflow was completed.
- **Not verified** — not accessible without authentication, not exercised to avoid an external action, or otherwise outside this inspection.

## Pages and sections inspected

| Page | Status | Verified public content |
| --- | --- | --- |
| `/` | Inspected | Hero search panel; browse and request CTAs; popular categories; recent listings; buyer/vendor calls to action; footer links. |
| `/listings?category=engine-mechanical` | Inspected | Search field, filter control, result count, listing-card grid, condition badges, prices, vendor and location text, saved-part icons, and “Load More”. |
| `/listings/adc2b24c-4382-45ca-88ae-240b96b82b39` | Inspected | Public listing detail: price, condition, vehicle information, compatibility, description, vendor card, save/feedback/report controls, and a directions link. |
| `/vendors/nissi-auto-parts-1626` | Inspected | Public vendor profile with verification badge, location, shop description, WhatsApp and call controls, and the vendor's listing cards. |
| `/about` | Inspected | Public explanation of MyFita's problem, audience, trust positioning, and data-protection information. |
| `/blog` | Inspected | Searchable public guide library with buyer, vendor, and market/parts guide categories. |
| `/help` | Inspected | Public buyer and vendor walkthrough index, FAQs, and support contact options. |
| `/auth?mode=login` | Viewed only | Phone verification login and an email-login alternative. No information was entered. |
| `/auth?mode=signup` | Viewed only | Buyer and seller role selection. No role was selected. |
| `/auth?mode=login&next=/request` | Viewed only | Part-request entry redirects to login. |
| `/dashboard` | Viewed only | Redirected to `/auth`; vendor dashboard is not public. |

## Features visibly available

### Verified observations

- The homepage identifies MyFita as “Ghana's auto parts marketplace” and presents a search panel for parts, part numbers, or vehicles, with vehicle make, model, and year selectors.
- Public browsing supports category entry points and an all-listings catalogue. The inspected category view displayed a text search field, a filter control, a result count, listing cards, and a load-more control.
- Listing cards visibly show condition labels such as OEM, Used, or Aftermarket; price or “Contact for price”; part name; and vendor/location text.
- A public listing detail page exposes the listed part's specification, vehicle compatibility, description, vendor identity/location, a directions link, and safety guidance to confirm stock, price, part number, and fitment with the vendor before buying.
- A public vendor profile exposes an identified vendor's public shop profile, verification state, location, a parts grid, and visible WhatsApp and call actions. Those actions were not opened, so no contact was made.
- Public About, Blog, and Help pages describe the service and contain buyer and vendor guidance.
- Login uses a phone-number verification flow and offers an email-login alternative. Signup visibly starts with a “buying parts” or “selling parts” role decision.

### Actual public journey verified

1. Open the homepage.
2. Browse category or listing results.
3. Inspect an individual part and its compatibility/specification details.
4. Open the public vendor profile.
5. See the direct-contact options and directions link.

The site itself states that the final purchase is arranged directly with the vendor. This inspection did not initiate a call, WhatsApp conversation, or purchase.

## Audience-specific observations

### Mechanics

**Verified observation:** The public About and Help content explicitly includes mechanics among buyers, alongside car owners and fleet operators. The public browsing journey lets a visitor search parts, compare listing details, review compatibility information, view vendor profiles, and see direct-contact/directions options.

**Not verified:** There was no separately accessible mechanic dashboard or mechanic-only workflow in the public, unauthenticated surface. Any post-login request, saved-parts, alerts, or profile behaviour was not tested.

### Buyers

**Verified observation:** Buyers can publicly browse listings, filter/search the catalogue, inspect part details, see vendor and location information, and access a public vendor profile. The Help content presents buyer guides for account setup, search/compare/contact, saved parts, missing-part requests, and profile/device help.

**Reasonable interpretation:** The guide titles indicate intended buyer journeys for saving parts and requesting missing parts.

**Not verified:** The part-request form and saved-parts function require authentication or an interaction that was intentionally not completed.

### Vendors

**Verified observation:** The public site offers “Start selling,” displays public vendor profiles and visible verification badges, and exposes vendor contact paths from a profile.

**Reasonable interpretation:** Public Help guide titles describe intended vendor workflows for shop setup, verification status, adding a part with photos/details/review, managing price and stock status, and reading buyer activity/notifications.

**Not verified:** The vendor dashboard redirects to login, so no authenticated vendor workflow, inventory editing, verification process, analytics, or notification state was inspected.

## Visual design characteristics

### Verified observations

- **Colours:** Deep navy dominates headers and hero panels; vivid orange is used for primary actions, search icons, pricing, and accents; the content background is pale blue-grey; cards are white with soft slate borders. Green is used for verification/OEM status signals.
- **Typography:** Large, heavy sans-serif display headlines pair with smaller, muted sans-serif supporting copy. Orange all-caps overlines help organise major homepage sections.
- **Layout:** Desktop uses a fixed dark top bar, an editorial split hero with a large search module, generous whitespace, and multi-column card grids. Listing/detail pages use wide content areas, clear back navigation, and rounded information panels.
- **Navigation:** Desktop shows the logo, Ghana location control, Log In, and Sign Up in the header. The inspected mobile homepage uses a compact top header plus a fixed bottom bar with Home and Log In. The mobile hero stacks the search controls vertically.
- **Cards and imagery:** Listings use large rounded cards, status pills, heart/save icons, vendor labels, and product-image areas. In the inspected data set, some listing image areas displayed a branded placeholder illustration while others displayed vendor product photography.
- **Responsive behaviour:** Four desktop listing cards fit across the captured 1440px view; the captured mobile result view presents one large card at a time, preserves the search/filter controls, and retains fixed bottom navigation.

## Authentication boundaries and inaccessible sections

- `/dashboard` redirected to `/auth`; the vendor dashboard is not publicly accessible.
- The “Request a part” entry point directed unauthenticated users to login with `/request` as the next destination.
- No signup role was selected and no verification code, email address, or password was entered.
- Save, purchase-feedback, listing-report, WhatsApp, call, and directions controls were not activated to avoid account changes, messages, reports, or external application actions.

## Errors and limitations

- No broken public page or user-facing error state was observed on the inspected routes.
- While rendering some public pages, the browser recorded background `401` responses from authenticated “current user”/ratings endpoints. The affected public pages still rendered. This is recorded as an unauthenticated-session behaviour, not as a confirmed user-facing defect.
- The mobile `search-button-loading-state.png` capture records the visible skeleton state immediately after selecting the homepage's Search parts control. It is not a preferred case-study visual.
- This was a public-surface inspection only. No claims are made about post-login functionality, transaction completion, customer outcomes, inventory correctness, payment processing, or internal vendor operations.

## Screenshot inventory and strongest references

There are 13 screenshots: 8 desktop and 5 mobile.

### Strongest references for a later case study

1. `desktop/home-hero-navigation.png` — clearest expression of the marketplace brand, hero, search interface, and desktop navigation.
2. `desktop/marketplace-search-toyota.png` — public catalogue search input, filtering affordance, condition badges, prices, and product-card hierarchy.
3. `desktop/listing-detail-hub.png` — a detailed buyer decision screen with compatibility, vendor, safety, and direction information.
4. `desktop/vendor-profile-nissi-auto-parts.png` — public vendor identity, verification, contact affordances, and vendor inventory context.
5. `mobile/home-hero.png` — mobile hero/search layout and fixed bottom navigation.
6. `mobile/mobile-marketplace-results.png` — single-column mobile card treatment, search, filters, and mobile navigation.

### Full inventory

- `desktop/about-myfita.png`
- `desktop/home-full-page.png`
- `desktop/home-hero-navigation.png`
- `desktop/listing-detail-hub.png`
- `desktop/login-screen.png`
- `desktop/marketplace-category-results.png`
- `desktop/marketplace-search-toyota.png`
- `desktop/vendor-profile-nissi-auto-parts.png`
- `mobile/home-hero.png`
- `mobile/mobile-listing-detail-hub.png`
- `mobile/mobile-marketplace-results.png`
- `mobile/mobile-vendor-profile-nissi-auto-parts.png`
- `mobile/search-button-loading-state.png`

## Case-study visual-use caution

The screenshots contain public prices, shop names, locations, and product data. They are suitable as internal reference material from this inspection. Publication in a Linfy case study should be separately approved and, where appropriate, cropped, anonymised, or recreated so that no public listing is accidentally presented as an endorsement, a current price, or a customer outcome.
