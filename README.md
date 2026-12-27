# B2B Video Studio

A single Remotion repository for multiple independent B2B educational video projects.

## Structure

- `src/components` — reusable animation and visual components shared by every video.
- `src/styles` — shared colors, typography, and design tokens.
- `projects/<video-name>` — one folder per video, containing its scenes, script, and assets.
- `public` — static assets such as audio, fonts, and shared images.

## Requirements

- Node.js 20.19+ or 22.12+
- npm

## Setup

```bash
npm install
npm run studio
```

Open the Remotion Studio URL printed in your terminal and select **StylePreview**.

## Render the starter preview

```bash
npm run render:style-preview
```

The MP4 will be written to `out/style-preview.mp4`.

## Add a new video

1. Create a new folder under `projects/`.
2. Put that video's script, scenes, and assets inside its folder.
3. Export its composition from the project folder.
4. Register the composition in `src/Root.tsx`.
5. Add a render script to `package.json`.

Shared components should stay generic. Video-specific content and assets should stay inside that video's project folder.

## Visual direction

The initial style preview establishes the direction: warm off-white background, dark typography, vivid green accents, editorial layouts, floating UI cards, and clean motion graphics. No mascot or cartoon character.

## Remotion licensing

Review Remotion's current license terms before using this repository commercially: https://www.remotion.dev/license
