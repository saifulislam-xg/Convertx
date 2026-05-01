import {
  ArrowDownToLine,
  FileQuestion,
  RefreshCw,
  Upload,
} from 'lucide-react'
import { createElement, useCallback, useMemo, useRef, useState } from 'react'
import { toast } from 'sonner'

import { kindIcon, outputIcon } from '@/components/format-icons'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  DETECTED_LABELS,
  OPTIONS_BY_KIND,
  type DetectedKind,
  type FormatOption,
  type OutputFormat,
} from '@/data/formats'
import { detectFileKind } from '@/lib/detect'
import { cn } from '@/lib/utils'
import {
  createMockConversionBlob,
  runMockProgress,
} from '@/lib/mock-convert'

type Phase = 'idle' | 'ready' | 'converting' | 'done'

const SUPPORTED_HINT =
  'PDF, DOCX, PPTX, XLSX, CSV, JPG, PNG, WEBP, HEIC, SVG, MP4, MP3, WAV, GIF'

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  const n = bytes / k ** i
  return `${n < 10 && i > 0 ? n.toFixed(1) : Math.round(n)} ${sizes[i]}`
}

export function ConvertWorkspace() {
  const inputRef = useRef<HTMLInputElement>(null)
  const [file, setFile] = useState<File | null>(null)
  const [kind, setKind] = useState<DetectedKind>('unknown')
  const [selected, setSelected] = useState<OutputFormat | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [dragOver, setDragOver] = useState(false)
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [downloadName, setDownloadName] = useState<string | null>(null)

  const options: FormatOption[] = useMemo(
    () => (kind !== 'unknown' ? OPTIONS_BY_KIND[kind] : []),
    [kind],
  )

  const revokeDownload = useCallback(() => {
    setDownloadUrl((prev) => {
      if (prev) URL.revokeObjectURL(prev)
      return null
    })
    setDownloadName(null)
  }, [])

  const triggerDownload = useCallback(() => {
    if (!downloadUrl || !downloadName) return
    const a = document.createElement('a')
    a.href = downloadUrl
    a.download = downloadName
    a.click()
  }, [downloadUrl, downloadName])

  const reset = useCallback(() => {
    revokeDownload()
    setFile(null)
    setKind('unknown')
    setSelected(null)
    setPhase('idle')
    setProgress(0)
    if (inputRef.current) inputRef.current.value = ''
  }, [revokeDownload])

  const assignFile = useCallback((f: File) => {
    revokeDownload()
    const k = detectFileKind(f)
    setFile(f)
    setKind(k)
    setSelected(null)
    setPhase('ready')
    setProgress(0)
    if (k === 'unknown') {
      toast.error('Could not recognize this file type from extension or MIME.')
    } else {
      toast.success(`Detected: ${DETECTED_LABELS[k]}`)
    }
  }, [revokeDownload])

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault()
      setDragOver(false)
      const f = e.dataTransfer.files?.[0]
      if (f) assignFile(f)
      else toast.error('Drop a file to continue.')
    },
    [assignFile],
  )

  const onPick = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const f = e.target.files?.[0]
      if (f) assignFile(f)
    },
    [assignFile],
  )

  const onConvert = useCallback(async () => {
    if (!file || !selected || kind === 'unknown') return
    const option = options.find((o) => o.id === selected)
    if (!option) return

    setPhase('converting')
    setProgress(0)
    try {
      await runMockProgress(setProgress, 2400)
      const { url, filename } = createMockConversionBlob(
        file.name,
        option,
        file,
      )
      revokeDownload()
      setDownloadUrl(url)
      setDownloadName(filename)
      const a = document.createElement('a')
      a.href = url
      a.download = filename
      a.click()
      setPhase('done')
      toast.success(`Converted to ${option.label}`)
    } catch {
      toast.error('Conversion failed. Try again.')
      setPhase('ready')
    }
  }, [file, selected, kind, options, revokeDownload])

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6">
      {!file && (
        <div className="mx-auto max-w-3xl">
          <label
            htmlFor="convertx-file"
            onDragOver={(e) => {
              e.preventDefault()
              setDragOver(true)
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={onDrop}
            className={cn(
              'flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-16 transition-all duration-300 sm:py-24',
              dragOver
                ? 'border-violet-400 bg-violet-500/10 shadow-[0_0_40px_-10px_rgba(139,92,246,0.6)]'
                : 'border-zinc-700 bg-zinc-900/40 hover:border-violet-500/60 hover:bg-zinc-900/70',
            )}
          >
            <input
              ref={inputRef}
              id="convertx-file"
              type="file"
              className="sr-only"
              onChange={onPick}
            />
            <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/30 to-blue-600/30 ring-1 ring-violet-500/40">
              <Upload className="h-8 w-8 text-violet-300" />
            </div>
            <p className="mb-2 text-center text-lg font-medium text-zinc-100">
              Upload any file to get started
            </p>
            <p className="mb-6 text-center text-sm text-zinc-500">
              Drag and drop here, or click to browse
            </p>
            <p className="max-w-md text-center text-xs leading-relaxed text-zinc-600">
              Supported formats: {SUPPORTED_HINT}
            </p>
          </label>
        </div>
      )}

      {file && (
        <div className="space-y-8 transition-opacity duration-300 ease-out animate-[fadeIn_0.35s_ease-out]">
          <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-blue-600/25 ring-1 ring-white/10">
                {createElement(kindIcon(kind), {
                  className: 'h-7 w-7 text-violet-300',
                })}
              </div>
              <div className="min-w-0 text-left">
                <p className="truncate font-medium text-zinc-100">{file.name}</p>
                <p className="text-sm text-zinc-500">
                  {formatBytes(file.size)} ·{' '}
                  <span className="text-violet-400">
                    {DETECTED_LABELS[kind]}
                  </span>
                </p>
              </div>
            </div>
            <Button
              type="button"
              variant="outline"
              className="shrink-0 border-zinc-700"
              onClick={reset}
            >
              <RefreshCw className="h-4 w-4" />
              New file
            </Button>
          </div>

          {kind === 'unknown' && (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-amber-900/50 bg-amber-950/20 p-10 text-center">
              <FileQuestion className="h-12 w-12 text-amber-400/90" />
              <div>
                <p className="font-medium text-zinc-200">
                  No conversion options for this file
                </p>
                <p className="mt-1 text-sm text-zinc-500">
                  Try a supported format from the list above.
                </p>
              </div>
            </div>
          )}

          {kind !== 'unknown' && (
            <>
              <div>
                <h2 className="mb-4 text-left text-lg font-semibold text-zinc-100">
                  Choose output format
                </h2>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                  {options.map((opt) => {
                    const Icon = outputIcon(opt.id)
                    const isSel = selected === opt.id
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelected(opt.id)
                          if (phase === 'done') setPhase('ready')
                        }}
                        className={cn(
                          'group relative flex flex-col items-start gap-3 rounded-xl border bg-zinc-900/60 p-5 text-left transition-all duration-200',
                          isSel
                            ? 'border-transparent bg-gradient-to-br from-violet-600/20 to-blue-600/20 shadow-[0_0_0_2px_rgba(139,92,246,0.8),0_0_28px_-4px_rgba(59,130,246,0.55)]'
                            : 'border-zinc-800 hover:border-zinc-600 hover:bg-zinc-900',
                        )}
                      >
                        <div
                          className={cn(
                            'flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-800 transition-colors',
                            isSel &&
                              'bg-gradient-to-br from-violet-600/40 to-blue-600/40',
                          )}
                        >
                          <Icon
                            className={cn(
                              'h-5 w-5 text-zinc-400 transition-colors group-hover:text-zinc-200',
                              isSel && 'text-violet-200',
                            )}
                          />
                        </div>
                        <div>
                          <p className="font-semibold text-zinc-100">
                            {opt.label}
                          </p>
                          <p className="mt-1 text-sm text-zinc-500">
                            {opt.description}
                          </p>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>

              {phase === 'converting' && (
                <div className="space-y-3 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6">
                  <div className="flex justify-between text-sm text-zinc-400">
                    <span>Converting…</span>
                    <span>{progress}%</span>
                  </div>
                  <Progress value={progress} />
                </div>
              )}

              <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                {phase !== 'done' && (
                  <Button
                    type="button"
                    size="lg"
                    className="min-w-[200px] rounded-xl text-base font-semibold"
                    disabled={!selected || phase === 'converting'}
                    onClick={() => void onConvert()}
                  >
                    Convert
                  </Button>
                )}
                {phase === 'done' && (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <Button
                      type="button"
                      size="lg"
                      variant="secondary"
                      className="rounded-xl border border-emerald-800/80 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-950/60"
                      onClick={() => {
                        triggerDownload()
                        toast.success('Download started')
                      }}
                    >
                      <ArrowDownToLine className="h-5 w-5" />
                      Download
                    </Button>
                    <Button
                      type="button"
                      size="lg"
                      variant="outline"
                      className="rounded-xl border-zinc-700"
                      onClick={reset}
                    >
                      Convert another file
                    </Button>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  )
}
