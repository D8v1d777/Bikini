# SOLUN — Manus media-only asset brief

## Objective

Create a cohesive, cinematic motion-and-sound asset pack for the SOLUN architectural swimwear hero. This is an **asset-production-only** task. Do not redesign, implement, refactor, or edit the website.

Visual north star: the supplied SOLUN hero reference image (attach it to the Manus task). Reproduce its visual language: full-bleed Mediterranean coastal architecture, clear blue sky and sea, warm pale stone, hard natural sunlight, deep editorial shadows, an adult fashion model prominently framed on the right, restrained white typography-safe negative space on the left, and quiet luxury campaign photography.

The hero garment in the reference is a pearl/ivory wrap-style bikini with a sculptural gathered bandeau, fine integrated straps, a small warm-metal centre detail, and matching high-cut bottoms with clean wrap-like strap geometry. Preserve that garment design and colour. Do not substitute black one-pieces, sporty racerbacks, string bikinis, lingerie, cut-outs, sheer fabric, or unrelated swimwear. Keep anatomy, garment seams, straps, coverage, and metal detail physically plausible and consistent between frames.

## Deliverables — media files only

Create the following and commit/push them to this branch:

- `public/media/manus/solun-hero-loop.mp4` — 8–12 second seamless or near-seamless 16:9 hero background loop, 1920×1080 minimum, 24/25/30 fps, H.264 MP4, no baked-in text, no logo, no watermark, no audio track.
- `public/media/manus/solun-hero-mobile.mp4` — 8–12 second 9:16 or 4:5 crop composed specifically for mobile, not merely a careless centre crop; same model, garment, location, lighting, and grade.
- `public/media/manus/solun-ambient-bed.wav` — 45–60 second original instrumental ambient sound bed, 48 kHz, 24-bit WAV, stereo. No vocals, lyrics, speech, recognisable copyrighted melody, or abrupt ending. Sound should evoke warm coastal air, distant surf, subtle water movement, and a restrained modern fashion-film score. Keep it elegant, minimal, and low-density so it does not compete with the visuals.
- `public/media/manus/solun-water-texture.wav` — 15–20 second original subtle water/surf texture, 48 kHz, 24-bit WAV, stereo, clean loop point, no voices.
- `public/media/manus/README.md` — list exact files, codecs, dimensions, duration, frame rate, audio sample rate/bit depth, file sizes, loop notes, and any limitations.

## Motion direction

Make the scene feel alive but restrained:
- gentle coastal breeze moving the model's hair and fabric only naturally;
- subtle moving water reflections and slow ripples in the pool/sea;
- very slow, controlled camera drift or almost imperceptible push-in;
- slight sunlight shimmer on the stone/water, without exposure flicker;
- model movement limited to natural breathing, a tiny head/eye movement, or a subtle posture shift.

Keep the model's face, body, swimsuit construction, and proportions stable across the entire clip. No morphing, melting, flicker, frame warping, extra limbs, sudden gestures, fast cuts, camera shake, artificial lens flares, particle overlays, fake 3D, or hyperactive motion. Do not add UI, text, titles, captions, graphics, or sound-reactive visuals.

## Brand and implementation constraints

- The assets must look like the supplied reference belongs to one coherent SOLUN campaign.
- Do not invent a new collection, product, garment silhouette, brand identity, typography system, colour palette, or campaign slogan.
- No website source-code changes, package changes, HTML/CSS/JS/TS changes, dependency changes, build config changes, or deployment changes.
- Do not modify existing assets or delete anything.
- Only add the media files and the media README listed above.
- Do not commit generated previews, storyboards, prompt dumps, temporary frames, source project files, or unrelated files.
- Optimise the MP4s for web delivery; keep each video reasonably compressed while retaining visible garment and skin detail. Keep audio files compact and clean.
- Use Git LFS only if absolutely necessary and explain why; prefer web-ready compressed deliverables compatible with the existing repository.

## Git instructions

Repository: `https://github.com/D8v1d777/Bikini`
Target branch: `solun/manus-media-assets`
Base commit: `d07cbcead4e8276b1251997e25414e52e09a72a6`

Commit only the five listed deliverables. Do not touch `main`, `solun/editorial-assets`, or any other branch. Do not merge or deploy. Push the completed commit to `solun/manus-media-assets`.

Before finishing, verify every file exists in the branch, media files decode, video dimensions/durations are correct, both video files play without a black/frozen opening, audio is audible and loops cleanly, and all media references are documented. Report the commit SHA, exact file sizes, codec metadata, and any quality caveats. If you cannot satisfy a requirement, state it rather than silently substituting a different asset.
