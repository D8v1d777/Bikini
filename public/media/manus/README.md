# SOLUN Manus media assets

These five files are the media-only hero pack for the SOLUN architectural swimwear campaign. No website source, existing asset, dependency, or build configuration was changed.

| File | Size | Technical metadata | Loop / usage notes |
|---|---:|---|---|
| `solun-hero-loop.mp4` | 5,568,507 bytes | H.264 High, 1920×1080, 24 fps, 8.000 s, yuv420p, no audio stream | Landscape hero motion. Slow controlled push-in with restrained natural movement. Near-seamless rather than mathematically seamless; the first and last frames are visually unobtrusive but not identical. |
| `solun-hero-mobile.mp4` | 7,263,449 bytes | H.264 High, 1080×1920, 24 fps, 8.000 s, yuv420p, no audio stream | Portrait 9:16 composition derived from the same source shot with a dynamic right-weighted crop that follows the subject. It is not a separate model generation. |
| `solun-ambient-bed.wav` | 16,701,756 bytes | PCM signed 24-bit little-endian, stereo, 48 kHz, 57.992 s | Original instrumental ambient bed. Sparse, low-density, and designed to sit beneath the hero visuals. Soft tail supports looping/fading. |
| `solun-water-texture.wav` | 5,184,102 bytes | PCM signed 24-bit little-endian, stereo, 48 kHz, 18.000 s | Original subtle coastal water ambience. Generated with a seamless-loop intention and trimmed/encoded to an exact 18-second loop length. |

## Delivery limitations

The video generation was produced as one 8-second landscape source and the portrait asset was reframed from that same source to preserve the model, garment, location, lighting, and colour grade. The clip contains no text, logo, watermark, or audio. The motion is deliberately minimal: a slow camera push-in, subtle hair/breathing movement, and water reflections. Because the source is a continuous push-in rather than a ping-pong or crossfaded loop, playback should use a gentle loop or crossfade in the page implementation if a perfectly invisible repeat is required.

The soundtrack and water texture are separate WAV assets and are not baked into either MP4. The supplied source audio was converted to stereo 48 kHz 24-bit PCM WAV for web integration workflows that require that exact delivery format.
