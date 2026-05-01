import type { FormatOption } from '@/data/formats'

export interface MockDownloadResult {
  url: string
  filename: string
}

/** Creates a mock output file and returns object URL for download */
export function createMockConversionBlob(
  sourceName: string,
  option: FormatOption,
  sourceBlob: Blob,
): MockDownloadResult {
  const base = sourceName.replace(/\.[^/.]+$/, '') || 'converted'
  const filename = `${base}_convertx${option.extension}`

  const header = `ConvertX — mock conversion\nFrom: ${sourceName}\nTo: ${option.label}\n---\n`
  const body =
    sourceBlob.type.startsWith('text/') ||
    option.id === 'txt' ||
    option.id === 'html'
      ? header +
        `(Mock: original bytes referenced as ${sourceBlob.size} bytes)\n`
      : header +
        `Binary mock placeholder (${sourceBlob.size} bytes source).\n`

  const mime =
    option.id === 'html'
      ? 'text/html'
      : option.id === 'txt' || option.id === 'csv'
        ? 'text/plain;charset=utf-8'
        : 'application/octet-stream'

  const blob =
    option.id === 'html'
      ? new Blob(
          [
            `<!DOCTYPE html><html><head><meta charset="utf-8"><title>ConvertX mock</title></head><body><pre>${escapeHtml(body)}</pre></body></html>`,
          ],
          { type: mime },
        )
      : new Blob([body], { type: mime })

  const url = URL.createObjectURL(blob)
  return { url, filename }
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

/** Simulated conversion progress 0–100 */
export function runMockProgress(
  onProgress: (pct: number) => void,
  durationMs = 2200,
): Promise<void> {
  return new Promise((resolve) => {
    const start = performance.now()
    const tick = () => {
      const elapsed = performance.now() - start
      const t = Math.min(1, elapsed / durationMs)
      const eased = 1 - (1 - t) ** 2
      onProgress(Math.round(eased * 100))
      if (t >= 1) {
        resolve()
        return
      }
      requestAnimationFrame(tick)
    }
    requestAnimationFrame(tick)
  })
}
