# SOLUN Editorial Asset Handoff

Status: implementation brief only. No new generated campaign images are included in this commit.

## Direction

SOLUN is commercially wearable architectural luxury swimwear. Campaign imagery must look like premium real-world fashion photography, while all depicted models are fictional adults (25+). Cast across Black, East Asian, South Asian, Latina, Mediterranean and mixed-heritage appearances, with varied heights and body builds. Avoid one-face repetition, implausible anatomy, excessive retouching, plastic skin, and AI-looking hands or fabric.

Use tasteful swimwear advertising: confident editorial poses, natural body proportions, accurate garment coverage, non-explicit framing, natural daylight, real-feeling coastal/pool/architectural locations. No celebrity likenesses and no copied brand marks.

## Collection visual direction

- MONOLITH: basalt, charcoal, mineral black; sculptural seams, asymmetric but wearable straps, clean support, architectural poolside settings.
- LUMEN: pearl, chalk, sea-glass, refractive blue; refined bandeau and adjustable-strap options, subtle sheen, bright coastal light.
- STRATA: ochre, sienna, terracotta, sediment; textured or softly ruched fabric, layered but functional straps, warm stone settings.

## Product-design principles

Study competitors for principles, not replicas:
- Hunza G: recognisable textile identity and stretch behaviour.
- ERES: restraint, proportion and precise finishing.
- Monday Swimwear: fit options and bust-support thinking.
- Matteau: timeless, wearable silhouettes.
- Alaïa: sculptural shaping translated into practical construction.

Every proposed style must be original. Do not reproduce a competitor's exact cut, signature hardware, print, monogram, logo or trade dress. Treat support, coverage, lining, adjustability, grading and wet/dry opacity as design requirements—not afterthoughts. Do not claim technical fit validation without real fit testing.

## Brand identity

Replace the oversized star/AI-looking lockup with a restrained custom SOLUN wordmark:
- modest scale in the site header;
- deliberate letter spacing and refined typography;
- monochrome by default;
- optional small original abstract S mark for labels/hardware;
- no starburst, copied monogram, or imitation of Calvin Klein/Gucci logos.

## Asset production rules (mandatory)

1. Deliver individual images, never a contact sheet as a production website asset.
2. If generation produces a grid/contact sheet, slice it into separate files before commit.
3. Inspect every crop for grid seams, borders, clipped heads/limbs, distorted hands, broken garment construction, text/logo artifacts and repeated faces.
4. Never upscale a crop to disguise insufficient source resolution.
5. Export optimised WebP (keep a high-quality source only if useful); target roughly 1600 px on the long edge for hero/editorial and 900–1200 px for cards, quality 80–88.
6. Use descriptive names: `monolith-model-01.webp`, `lumen-editorial-01.webp`, `strata-model-01.webp`. Keep model/collection/shot identifiers stable.
7. Store production images under `public/images/campaign/solun/`. Do not overwrite existing files until the new replacement is reviewed.
8. Do not add a collage to the website. A contact sheet may be kept outside production assets for internal review only.
9. Verify file type, dimensions, byte size, and GitHub path after upload.
10. Do not commit images with accidental third-party logos, jewellery marks, watermarks or malformed SOLUN text. Prefer no text rendered into the photograph; implement the wordmark in HTML/CSS.

## Existing asset warning

The branch already contains earlier campaign files. Review them individually before reuse. In particular, do not assume `campaign-study.webp` is a usable hero: it is a multi-panel contact sheet. Some older images also contain prominent oversized star branding or third-party-looking monogram artifacts. Do not silently promote those to production.

## Acceptance checklist

- [ ] Distinct adult models across ethnicity and body-build range; no repeated face pretending to be multiple people.
- [ ] Realistic skin, hands, hair, fabric tension, seams, straps and closures.
- [ ] Swimwear remains tasteful and commercially appropriate.
- [ ] All assets are individual files, correctly cropped and reviewed.
- [ ] No celebrity likenesses, copied branding, watermarks or text artifacts.
- [ ] All three collections have coherent but distinct visual treatments.
- [ ] Responsive crops work at desktop and mobile aspect ratios.
- [ ] Website references only verified individual asset paths.
- [ ] No changes to `main`; no merge until visual review and checks pass.


## Campaign Archive slot map (2026-11-30)

The second-page campaign archive lives at `/campaign`. Keep it additive; do not compress its sections into the homepage or replace the existing storefront.

The page's nine reserved campaign image slots are tracked in `src/data/campaign-assets.json` and rendered by `src/components/media/CampaignImageSlot.tsx`. The manifest is the source of truth for each stable key, target path, crop ratio and alt text:

- `campaign-hero-01`
- `monolith-editorial-01`
- `monolith-detail-01`
- `lumen-editorial-01`
- `lumen-detail-01`
- `strata-editorial-01`
- `strata-detail-01`
- `cast-study-01`
- `atelier-process-01`

All are intentionally `reserved` with `imageSrc: null` until their individual final images pass manual review. When an image is approved, save it at the manifest's existing `path`, then change only that record to `status: "ready"` and set `imageSrc` to that path. Do not rename the stable key or route slot. The component deliberately avoids rendering a nonexistent image URL while the asset is reserved.

Page 2 also uses React Bits `ShinyText` and the verified catalog `LiquidButton` component. Keep motion restrained and preserve reduced-motion behaviour. 21st.dev component retrieval is a separate optional source and requires its connected MCP/API-key setup; do not claim a component was installed unless its source has actually been retrieved and verified.


## Generation and preview handoff (2026-11-30)

- The Render editorial preview is deployed from `solun/editorial-assets`: https://solun-editorial-preview.onrender.com/
- Direct `/campaign/` navigation was previously missing a static entrypoint. `package.json` now runs `node scripts/create-static-route-entries.mjs` after the Vite build; the Render deployment completed successfully and the route returns the campaign archive content.
- The nine image slots remain intentionally reserved. No signed/temporary image URL was committed and no asset was marked production-ready without a verified repository file.
- Runway generated the following candidates (task IDs are durable retrieval references in the connected Runway workspace; they are not repository files):

| Slot | Candidate task ID | Status |
|---|---|---|
| `campaign-hero-01` | `33420198-6e25-4f85-aff4-d847e1e0df74` | Generated; not transferred/reviewed |
| `monolith-editorial-01` | `9d57339c-b512-477c-92b1-615edb9c5ffa` | Generated; not transferred/reviewed |
| `monolith-detail-01` | `0bbed1ca-9c77-41f2-a0b8-c6b9b3d25735` | Generated; not transferred/reviewed |
| `lumen-editorial-01` | `f75fb92e-c8bd-446b-a64d-622aeb6aa45d` | Generated; not transferred/reviewed |
| `lumen-detail-01` | `7d072e46-42ff-4700-9f1f-e0569aa56368` | Generated; not transferred/reviewed |
| `strata-editorial-01` | `fc36e44a-7030-4e6a-81e2-73056d22757d` | Generated; not transferred/reviewed |
| `strata-detail-01` | `31b0f3be-b487-4162-b69e-cfcc34a1771d` | Generated; not transferred/reviewed |
| `cast-study-01` | `85bb58ed-fb7c-42f7-b526-791ed1b0dd27` | Generated; not transferred/reviewed |
| `atelier-process-01` | `ed8d1315-0a81-4a1d-b88b-c156fb484150` | Generated; not transferred/reviewed |

Supplemental garment-specific candidates (not mapped to the nine archive slots): M-02 `44a5f638-7c94-4380-8e58-da22dd784b73`, L-02 `b9a18a17-5760-4794-be3f-629dbc0668b8`, and S-02 `032c7bf5-f667-4e5b-b175-5c092e6b4763`.

**Important:** The Runway outputs have not passed the required manual garment/anatomy/branding review and have not been downloaded into the repository. The temporary signed image URLs could not be transferred before expiry. Do not mark any manifest record ready, do not use older placeholder or watermarked campaign images as substitutes, and do not merge. Resume by retrieving the original Runway assets from the connected account, exporting individual WebP files, visually reviewing them against `docs/solun/CAMPAIGN-GARMENT-DIRECTION.md`, then updating the nine manifest records only for accepted files.

**Verified deployment commit:** `76de291cc81a0e6401d0e4bdc9fbc2615abb1d71` — static route generation fix. Render build and deploy succeeded.


## Asset transfer checkpoint (2026-11-30, late session)

Six of the nine generated Runway campaign candidates have been transferred as individual WebP files to their manifest paths on `solun/editorial-assets`: `campaign-hero-01`, `monolith-editorial-01`, `monolith-detail-01`, `lumen-editorial-01`, `lumen-detail-01`, and `strata-editorial-01`. The files are staged in the repository but **remain unreviewed**. Accordingly, all nine manifest records have been returned to `status: "reserved"` and `imageSrc: null`; the page must not render these candidates until manual review confirms anatomy, garment construction, material fidelity, crop and branding. The remaining candidates are `strata-detail-01`, `cast-study-01`, and `atelier-process-01`. Transfer attempts for the remaining files were blocked by Firecrawl's concurrent-session limit. No change was made to `main` and no merge was performed.


## Final asset review and release checkpoint (2026-11-30)

The Runway candidates were recovered through Firecrawl's browser sessions. The initial concurrency ceiling was caused by stale live sessions; their valid session IDs were stopped, releasing capacity. All nine original Runway tasks were retrievable. Individual WebP files were exported and stored in the repository. Visual review approved seven candidates for the campaign archive: `monolith-editorial-01`, `monolith-detail-01`, `lumen-detail-01`, `strata-editorial-01`, `strata-detail-01`, `cast-study-01`, and `atelier-process-01`. The `campaign-hero-01` candidate was rejected because the models are too distant to communicate the swimwear, and `lumen-editorial-01` remains reserved pending opacity/lining review. Their image files are not referenced by the manifest. The other seven records now use their existing manifest paths and are marked ready. No `main` changes, merge, or production-site changes were made.
