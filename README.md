# ConvertX

A clean, dark-themed file conversion web app. Drop any supported file and
ConvertX detects its type and shows only the conversion options that make
sense — PDF, Office docs, images, audio, and video.

> Conversion logic in this build is **simulated**. The UX flow (detection →
> selection → progress → download) is fully wired and produces a real
> downloadable artifact, but the actual binary transcode (e.g. PDF→DOCX,
> MP4→MP3) requires server-side tooling and isn't performed in the browser.

## Features

- **Smart format detection** — drop a file and we identify it from extension
  + MIME, then surface only valid output formats.
- **Conversion catalog** including:
  - PDF → DOCX, PPTX, XLSX, JPG, PNG, TXT, HTML
  - DOCX → PDF, TXT, HTML
  - PPTX → PDF, JPG, PNG (slides as images)
  - XLSX → PDF, CSV
  - CSV → XLSX, PDF
  - JPG / PNG / WEBP / HEIC / SVG image conversions
  - GIF ↔ MP4, PNG, JPG
  - MP4 → MP3, GIF, MOV, AVI
  - MP3 / WAV → MP3, WAV, AAC, OGG
- **Dark UI** — `#0f0f0f` background, purple → blue gradient accents,
  responsive 3-up format grid (1-up on mobile).
- **Selection glow** — selected card lights up with a gradient border.
- **Progress + success states** with toast notifications.
- **Support / Donate modal** — copy bKash / Nagad numbers in one click.
- **Footer** — `© Md Saiful Islam Masud 2026. All rights reserved.`

## Tech stack

- React 19 + TypeScript
- Vite 8
- Tailwind CSS v4
- shadcn-style primitives (Button, Card, Dialog, Toast)
- `lucide-react` icons, `class-variance-authority`, `clsx`, `tailwind-merge`

## Getting started

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
npm run lint     # eslint
```

## Project layout

```
src/
  App.tsx                  Top-level state machine (idle/ready/converting/done)
  components/
    Navbar.tsx             Logo + ☕ Support Me button
    Footer.tsx             Centered copyright line
    DropZone.tsx           Drag & drop upload with hover/active states
    FileInfo.tsx           Detected file summary card
    FormatGrid.tsx         3-up grid of conversion option cards
    ConvertProgress.tsx    Animated gradient progress bar
    SupportModal.tsx       bKash / Nagad payment cards + copy buttons
    FormatIcon.tsx         Category-tinted format badge
    ui/                    Button, Card, Dialog, Toast primitives
  lib/
    formats.ts             Format catalog + detection + conversion map
    mockConvert.ts         Simulated conversion + download helpers
    utils.ts               cn() and formatBytes()
```

## Customizing payment numbers

Edit the `BKASH_NUMBER`, `NAGAD_NUMBER`, and `SUPPORT_EMAIL` constants in
`src/components/SupportModal.tsx`.
