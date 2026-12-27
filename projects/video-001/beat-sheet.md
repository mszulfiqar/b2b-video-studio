# Video 001 — Beat Sheet

## Production lock

- Topic: Your missed calls are costing you jobs.
- Audience: US HVAC business owners.
- Format: 1080 × 1920, vertical 9:16.
- Frame rate: 30 fps.
- Narration: approved Deepgram Aura-2 Draco recording.
- Source duration: 37.16 seconds (891,840 samples at 24,000 Hz).
- Runtime: 1,115 frames at 30 fps (37.1667 seconds).
- Music, SFX, and burned-in captions: off by default.
- Render status: not authorized.

## Creative direction

Bold typography combined with a polished SaaS/product-explainer visual language. Use strong hierarchy, high-contrast scene changes, restrained interface graphics, and purposeful motion. Keep the story grounded in the HVAC call journey. Do not invent revenue figures, conversion rates, call counts, or customer data.

## Audio-led scene plan

The boundaries below follow audible pauses/phrase changes in the supplied recording. They are phrase-level edit points, not word-level forced-alignment timestamps.

| Scene | Time | Frames (30 fps) | Narration | Visual / motion |
|---|---:|---:|---|---|
| 01 — Hook + situation | 0.00–6.18s | 0–185 | “Your missed calls are costing you jobs. 9 PM. A homeowner has no heat.” | Open immediately on oversized “MISSED CALLS” typography. Hit “COSTING YOU JOBS” as the consequence. Shift into a cold-home cue: 9:00 PM clock, low thermostat temperature, winter-night palette. Use a fast typography-to-scene transition; avoid stock footage. |
| 02 — No answer | 6.18–9.24s | 185–277 | “They call your HVAC company. Nobody answers.” | A clean incoming-call interface. Ring animation, then missed-call state. Keep the phone UI large and legible; use a decisive cut on “Nobody answers.” |
| 03 — Next company | 9.24–13.56s | 277–407 | “So they call the next company on Google.” | Search-results-inspired layout with generic, fictional listings. Visually move attention from the first company to the next result. Do not use real company names or imply a real search screenshot. |
| 04 — Competitor wins | 13.56–18.18s | 407–545 | “That company picks up, books the appointment, and gets the job.” | Three linked beats: answered call → appointment booked → job secured. Make the sequence feel fast and inevitable, with a strong final “JOB BOOKED” state. |
| 05 — The hidden loss | 18.18–25.80s | 545–774 | “You're paying to generate calls, but your call log only shows the missed calls—not the jobs you may have lost.” | Show ad-spend/inbound-call context resolving into a call log with a missed-call entry. The lost job is represented as an unobserved opportunity, not a quantified loss. Emphasize “MISSED CALL” versus “JOB YOU MAY HAVE LOST.” |
| 06 — AI CSR answers | 25.80–29.18s | 774–875 | “Our AI CSR answers when your team can't,” | Transition from the unanswered call to an AI CSR answering. Use a simple call-state change and a clear “AI CSR ANSWERING” label. |
| 07 — Capture + book | 29.18–33.26s | 875–998 | “captures customer details, and books the service visit.” | Customer details populate a compact intake card, then resolve into a confirmed service-visit card. Keep all UI fields fictional and minimal. |
| 08 — CTA | 33.26–37.16s | 998–1115 | “Comment ‘DEMO’ and hear who could be answering your next call.” | Strong closing composition. “COMMENT ‘DEMO’” is the dominant action. Supporting line: “Hear who could be answering your next call.” Finish with a subtle incoming-call/answered-call motif. Hold the CTA through the final audio frame. |

## Motion rules

- Prioritize hard cuts and purposeful transitions over constant movement.
- Use brief, confident entrances; avoid slow fades and floaty motion.
- Animate only the element that carries the current spoken idea.
- Keep typography readable on a phone screen with generous safe margins.
- UI motion should communicate a state change (ringing, missed, answered, booked), not act as decoration.
- Keep each scene visually distinct while maintaining one coherent type system and palette.

## Approval gate

The user approved the visual direction and requested implementation. The composition is now implemented in `Video.tsx` and registered as `Video001`. Phrase-level boundaries drive the scene sequence. Word-level forced alignment and WAV integration remain pending; do not claim word-accurate synchronization. The approved narration WAV still needs to be placed at `public/video-001/narration.wav`. Do not render until the user explicitly says “render”.
