# ConvertX

ConvertX is a clean, dark-themed universal file converter web app.
Upload any file → it detects the format → it shows only the compatible
output formats → pick one → download.

> The conversion logic in this build is a UI demo: it simulates progress
> and produces a download with the requested extension. Wire it up to a
> real converter (cloud or WASM) by replacing `simulateConvert` in
> `src/lib/convert.ts`.

## Tech

- React 18 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui-style primitives (Radix UI + class-variance-authority)
- lucide-react icons
- sonner toast notifications

## Smart format detection

| Input | Output options |
| --- | --- |
| PDF  | DOCX, PPTX, XLSX, JPG, PNG, TXT, HTML |
| DOCX | PDF, TXT, HTML |
| PPTX | PDF, JPG, PNG |
| XLSX | PDF, CSV |
| CSV  | XLSX, PDF |
| JPG  | PNG, WEBP, PDF, SVG |
| PNG  | JPG, WEBP, PDF, SVG |
| WEBP | JPG, PNG, PDF |
| HEIC | JPG, PNG, PDF |
| SVG  | PNG, JPG, PDF |
| MP4  | MP3, GIF, MOV, AVI |
| MP3  | WAV, AAC, OGG |
| WAV  | MP3, AAC, OGG |
| GIF  | MP4, PNG, JPG |

## Run locally

```bash
npm install
npm run dev
```

Then open the dev server URL printed in the terminal.

## Build

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  App.tsx                      Root layout + state machine
  components/
    Navbar.tsx                 Logo + Support Me button
    Footer.tsx                 Trademark notice
    DropZone.tsx               Initial upload UI
    FileCard.tsx               Detected file summary card
    ConversionOptions.tsx      Grid of format option cards
    ConvertPanel.tsx           Convert flow: select → progress → done
    SupportModal.tsx           bKash + Nagad donation modal
    FormatIcon.tsx             Color-coded format icons
    ui/
      button.tsx               Button primitive
      dialog.tsx               Modal dialog primitive
      progress.tsx             Progress bar primitive
  lib/
    formats.ts                 Format registry + detection rules
    convert.ts                 Simulated conversion + download helper
    utils.ts                   `cn` + size formatter
```

---

© Md Saiful Islam Masud 2026. All rights reserved.
