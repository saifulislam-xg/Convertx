import { FORMATS, type FormatId } from '@/lib/formats'

/**
 * "Mock" conversion that produces a downloadable file with a sensible
 * payload for the chosen output type. The real heavy lifting (PDF→DOCX,
 * MP4→MP3, etc.) requires server-side tooling — this stand-in keeps the
 * UX flow real: a usable file with the correct extension downloads at the
 * end of the simulated progress.
 */
export function buildConvertedBlob(source: File, target: FormatId): Blob {
  const meta = FORMATS[target]

  const baseName = source.name.replace(/\.[^/.]+$/, '') || 'converted'
  const note = `ConvertX — Simulated conversion\n\nSource file: ${source.name}\nSource size: ${source.size} bytes\nTarget format: ${meta.name} (.${meta.ext})\nGenerated at: ${new Date().toISOString()}\n`

  switch (target) {
    case 'txt':
      return new Blob([note], { type: 'text/plain' })

    case 'csv':
      return new Blob(
        [
          'field,value\n' +
            `source_name,${csvEscape(source.name)}\n` +
            `source_size,${source.size}\n` +
            `target_format,${meta.ext}\n` +
            `generated_at,${new Date().toISOString()}\n`,
        ],
        { type: 'text/csv' },
      )

    case 'html':
      return new Blob(
        [
          `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(baseName)}</title></head><body style="font-family:system-ui;padding:24px;"><h1>${escapeHtml(baseName)}</h1><p>${escapeHtml(note)}</p></body></html>`,
        ],
        { type: 'text/html' },
      )

    case 'svg':
      return new Blob(
        [
          `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><rect width="320" height="200" fill="#0f0f0f"/><text x="50%" y="50%" text-anchor="middle" font-family="system-ui" font-size="20" fill="#fff">${escapeHtml(baseName)}.svg</text></svg>`,
        ],
        { type: 'image/svg+xml' },
      )

    default:
      return new Blob([note], { type: 'application/octet-stream' })
  }
}

export function buildConvertedFileName(source: File, target: FormatId): string {
  const base = source.name.replace(/\.[^/.]+$/, '') || 'converted'
  return `${base}.${FORMATS[target].ext}`
}

export function triggerDownload(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  a.rel = 'noopener'
  document.body.appendChild(a)
  a.click()
  a.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1500)
}

function csvEscape(v: string): string {
  if (/[",\n]/.test(v)) return `"${v.replace(/"/g, '""')}"`
  return v
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}
