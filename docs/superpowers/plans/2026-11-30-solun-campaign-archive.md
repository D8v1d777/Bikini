# SOLUN Campaign Archive Implementation Plan

> **For agentic workers:** Native execution in this session. Complete each task on `solun/editorial-assets`; do not merge until visual review and checks pass.

**Goal:** Add a distinct second-page SOLUN Campaign Archive that extends the existing storefront, reserves stable image slots for future campaign photography, and introduces carefully selected prebuilt motion and interaction components.

**Architecture:** Keep the current homepage, collections, product pages, and commerce flows intact. Add a dedicated `/campaign` route, a typed campaign asset manifest, a reusable image-slot renderer, React Bits ShinyText, and the selected Uniquel LiquidButton. Pending images render designed placeholders without requesting missing files. Each image slot uses a stable manifest key and production path.

**Tech Stack:** React 19, TypeScript, React Router 7, Vite 8, Tailwind CSS 4, Node built-in test runner. No new runtime dependencies.

**Spec:** `docs/solun/EDITORIAL-ASSET-HANDOFF.md`

## Global Constraints

- Work only on `solun/editorial-assets`; do not change `main`.
- Preserve existing Page 1 sections and existing shopping/cart/wishlist/checkout behavior.
- Add Page 2 at `/campaign`; do not compress extra sections into the homepage.
- Every planned campaign photograph must have a stable key, collection, aspect ratio, alt text, and destination under `/images/campaign/solun/`.
- Pending image slots must not render broken image URLs or fake campaign photos.
- Use individual WebP production assets only after manual visual review; do not use contact sheets as page imagery.
- Keep animations restrained, responsive, keyboard-friendly, and respectful of reduced-motion preferences.
- Do not add heavy dependencies or external stock imagery to fill the reserved campaign slots.

## Review Focus

- A missing or pending image must render a stable placeholder rather than a broken image.
- Manifest keys and destination paths must be unique.
- Invalid image aspect ratios must be rejected by tests.
- A future ready image must render using its supplied source and alt text.
- Direct navigation to `/campaign` must work with the existing router and Render SPA rewrite behavior.

---

### Task 1: Asset manifest and regression tests

**Files:**
- Create: `src/data/campaign-assets.json`
- Create: `tests/campaign-assets.test.mjs`
- Modify: `package.json` to add `npm test`

**Acceptance:** Nine distinct slots cover the campaign hero, three collection visuals, three construction/details, cast study, and atelier process. All begin as pending with null image sources. Node tests validate uniqueness, path convention, aspect ratios, and descriptive metadata.

### Task 2: Reusable image slot

**Files:**
- Create: `src/components/media/CampaignImageSlot.tsx`
- Create: `src/components/media/CampaignImageSlot.css`

**Acceptance:** The slot resolves one manifest key, renders a styled placeholder while pending, and only renders an image when a real source is present. It exposes stable data attributes for later asset audits.

### Task 3: Motion and action components

**Files:**
- Create: `src/components/motion/ShinyText.tsx` (React Bits source, with attribution)
- Create: `src/components/ui/LiquidButton.tsx` (selected Uniquel component)

**Acceptance:** ShinyText has no added runtime dependency and respects reduced motion. LiquidButton is installed from the catalog source and verified by the component catalog receipt.

### Task 4: Campaign Archive page and route

**Files:**
- Create: `src/pages/CampaignArchive.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/layout/Header.tsx`

**Acceptance:** A new Campaign navigation destination presents the archive as Page 2, with separate editorial sections and the nine reserved image slots. Existing pages and navigation destinations remain available.

### Task 5: Verification and preview

**Checks:**
- `npm test`
- `npm run lint`
- `npm run build`
- Verify the branch diff and ensure no changes reached `main`.
- Create a separate Render static preview for `solun/editorial-assets`; leave the existing `solun-bikini` production service on `main` untouched.
