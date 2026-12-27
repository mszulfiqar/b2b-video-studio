# B2B Video Studio

A single Remotion repository for producing short-form B2B educational videos and product explainers. Each video is an independent project; reusable components and design tokens are shared.

## Production workflow

Follow [WORKFLOW.md](WORKFLOW.md) for the complete production process, including script approval, Deepgram narration, storyboard approval, Remotion implementation, QA, review, and final-render authorization.

### Default production settings

- Video engine: Remotion
- Application code: React + TypeScript
- Default canvas: 1080 × 1920 at 30 fps (unless the brief specifies otherwise)
- Text-to-speech: Deepgram Aura-2
- Narration asset: `narration.wav`
- Audio timing/alignment: `words.json`
- Visuals: custom SVG/CSS and reusable components
- Music, sound effects, and burned-in captions: off by default
- Final rendering: only after an explicit **render** instruction

## Repository structure

- `src/components` — reusable animation and visual components shared across videos.
- `src/styles` — shared colors, typography, and design tokens.
- `projects/<video-name>` — one folder per video, containing its scenes, script, and assets.
- `public` — static assets such as audio, fonts, and shared images.
- `style-profiles` — reusable visual-direction guides.
- `WORKFLOW.md` — production SOP.
- `PROJECT_TEMPLATE.md` — checklist and file template for new video projects.

The documentation describes the intended workflow. Keep implementation aligned with the repository's actual code structure; do not create new source folders merely because they appear in a proposed architecture.

## Style profiles

Choose a visual direction per project rather than forcing every video into one look:

- [Architectural Field Notes](style-profiles/architectural-field-notes.md) — restrained editorial layouts and diagram-led storytelling.
- [SaaS Product Explainer](style-profiles/saas-product-explainer.md) — interface-inspired visuals and workflow explanations.
- [Bold Typography](style-profiles/bold-typography.md) — message-first typography and concise supporting visuals.

A profile is a starting point. The approved creative brief and visual plan define the final design for each video.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Setup

```bash
npm install
npm run studio
```

Open the Remotion Studio URL printed in your terminal and select the composition you want to inspect.

## Render the starter preview

```bash
npm run render:style-preview
```

The MP4 will be written to `out/style-preview.mp4`.

This command renders the repository's starter preview; it is not authorization to render a final client/project video.

## Add a new video

1. Read [WORKFLOW.md](WORKFLOW.md).
2. Create a project folder under `projects/` using [PROJECT_TEMPLATE.md](PROJECT_TEMPLATE.md).
3. Complete the brief, script, beat sheet, and visual plan.
4. Obtain script and storyboard approval at the workflow's approval gates.
5. Add the video's Remotion composition and register it in `src/Root.tsx`.
6. Keep shared components generic and video-specific content/assets in that project's folder.
7. Complete and document QA before requesting final-render approval.

## Remotion licensing

Review Remotion's current license terms before using this repository commercially: https://www.remotion.dev/license
