# Video 001 — Your Missed Calls Are Costing You Jobs

## Composition

- ID: `Video001`
- Format: 1080 × 1920 (vertical 9:16)
- Frame rate: 30 fps
- Duration: 1,115 frames (37.16 seconds)
- Narration: approved Deepgram Aura-2 Draco recording
- Music / SFX / burned-in captions: none

## Visual direction

Bold editorial typography with a polished SaaS/product-explainer language. The scenes use custom-built interface graphics and typography rather than stock footage. The palette uses deep forest charcoal, warm off-white, and lime accents.

## Scene sequence

1. Missed calls are costing you jobs; establish the after-hours no-heat situation.
2. The homeowner calls; nobody answers.
3. The homeowner moves to the next HVAC company in search results.
4. The competitor answers, books the visit, and gets the job.
5. The call log records the missed call but cannot show the job the company may have lost.
6. The AI CSR answers.
7. Customer details are captured and the service visit is booked.
8. Comment “DEMO” CTA.

The sequence uses the approved phrase-level beat boundaries. Word-level forced-alignment data has not yet been generated, so individual word animations are not claimed to be sample-accurate.

## Required narration asset

The approved WAV is not committed to this repository yet. Place the approved 24 kHz mono recording at:

`public/video-001/narration.wav`

The composition now plays the WAV through Remotion's `Audio` component. The audio binary itself is not committed yet; add the asset at the path above so Remotion can resolve it.

## Current status

- Visual composition: implemented in `Video.tsx`.
- Remotion registration: `Video001` in `src/Root.tsx`.
- Phrase-level timing: based on the approved 37.16-second narration; the composition duration is 1,115 frames.
- Word-level alignment: pending a real forced-alignment pass.
- Audio integration: implemented in `Video.tsx`; the WAV asset still needs to be added at `public/video-001/narration.wav`.
- Render: not run; requires explicit user authorization.
