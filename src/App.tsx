import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  CheckCircle2,
  File,
  FileQuestion,
  FileSpreadsheet,
  FileText,
  Film,
  Image as ImageIcon,
  Loader2,
  Music,
  Presentation,
  RefreshCw,
  Upload,
} from 'lucide-react'

import { FormatOptionIcon } from '@/components/FormatOptionIcon'
import { SupportDialog } from '@/components/SupportDialog'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import {
  detectFileKind,
  getConversionOptions,
  getDisplayTypeName,
  type ConversionOption,
  type DetectedKind,
} from '@/lib/format-options'
import { cn } from '@/lib/utils'

type Phase = 'idle' | 'ready' | 'converting' | 'done'

const SUPPORTED_FORMATS =
  'PDF, DOCX, PPTX, XLSX, CSV, JPG, PNG, WEBP, HEIC, SVG, MP4, MP3, WAV, GIF'

function formatBytes(bytes: number): string {
  if (bytes === 0) return '0 B'
  const k = 1024
  const sizes = ['B', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return `${parseFloat((bytes / k ** i).toFixed(1))} ${sizes[i]}`
}

function mockConvert(
  file: File,
  outputId: string,
  onProgress: (p: number) => void,
): Promise<Blob> {
  return new Promise((resolve) => {
    let p = 0
    const id = window.setInterval(() => {
      p += Math.random() * 18 + 5
      if (p >= 100) {
        p = 100
        window.clearInterval(id)
        onProgress(100)
        const header = `ConvertX mock output\nSource: ${file.name}\nTarget: ${outputId}\n\n`
        resolve(
          new Blob([header + 'This is a simulated conversion for demo purposes.'], {
            type: 'text/plain',
          }),
        )
      } else {
        onProgress(Math.min(p, 99))
      }
    }, 220)
  })
}

function TypeBadgeIcon({ kind }: { kind: DetectedKind }) {
  if (kind === 'unknown') {
    return (
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-amber-950/50 ring-1 ring-amber-700/50">
        <FileQuestion className="h-7 w-7 text-amber-400" />
      </div>
    )
  }
  const iconClass = 'h-7 w-7 text-violet-300'
  const wrap =
    'flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600/25 to-blue-600/25 ring-1 ring-violet-500/35'
  switch (kind) {
    case 'pdf':
      return (
        <div className={wrap}>
          <FileText className={iconClass} />
        </div>
      )
    case 'docx':
      return (
        <div className={wrap}>
          <FileText className={iconClass} />
        </div>
      )
    case 'pptx':
      return (
        <div className={wrap}>
          <Presentation className={iconClass} />
        </div>
      )
    case 'xlsx':
    case 'csv':
      return (
        <div className={wrap}>
          <FileSpreadsheet className={iconClass} />
        </div>
      )
    case 'jpg':
    case 'png':
    case 'webp':
    case 'heic':
    case 'svg':
    case 'gif':
      return (
        <div className={wrap}>
          <ImageIcon className={iconClass} />
        </div>
      )
    case 'mp4':
      return (
        <div className={wrap}>
          <Film className={iconClass} />
        </div>
      )
    case 'mp3':
    case 'wav':
      return (
        <div className={wrap}>
          <Music className={iconClass} />
        </div>
      )
    default:
      return (
        <div className={wrap}>
          <File className={iconClass} />
        </div>
      )
  }
}

export default function App() {
  const [supportOpen, setSupportOpen] = useState(false)
  const [file, setFile] = useState<File | null>(null)
  const [kind, setKind] = useState<DetectedKind>('unknown')
  const [options, setOptions] = useState<ConversionOption[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [phase, setPhase] = useState<Phase>('idle')
  const [progress, setProgress] = useState(0)
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null)
  const [toast, setToast] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const dragCounter = useRef(0)
  const [isDragging, setIsDragging] = useState(false)

  const showToast = useCallback((type: 'success' | 'error', message: string) => {
    setToast({ type, message })
    window.setTimeout(() => setToast(null), 4000)
  }, [])

  useEffect(() => {
    return () => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl)
    }
  }, [downloadUrl])

  const resetAll = useCallback(() => {
    if (downloadUrl) URL.revokeObjectURL(downloadUrl)
    setDownloadUrl(null)
    setFile(null)
    setKind('unknown')
    setOptions([])
    setSelectedId(null)
    setPhase('idle')
    setProgress(0)
  }, [downloadUrl])

  const applyFile = useCallback(
    (f: File) => {
      if (downloadUrl) URL.revokeObjectURL(downloadUrl)
      setDownloadUrl(null)
      setFile(f)
      const k = detectFileKind(f)
      setKind(k)
      setOptions(getConversionOptions(k))
      setSelectedId(null)
      setPhase('ready')
      setProgress(0)
      if (k === 'unknown') {
        showToast('error', 'Unsupported or unknown file type. Try another file.')
      }
    },
    [downloadUrl, showToast],
  )

  const openFilePicker = () => inputRef.current?.click()

  const onInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    if (f) applyFile(f)
    e.target.value = ''
  }

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current = 0
    setIsDragging(false)
    const f = e.dataTransfer.files?.[0]
    if (f) applyFile(f)
  }

  const onDragEnter = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current += 1
    setIsDragging(true)
  }

  const onDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    dragCounter.current -= 1
    if (dragCounter.current <= 0) setIsDragging(false)
  }

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const runConvert = async () => {
    if (!file || !selectedId) return
    setPhase('converting')
    setProgress(0)
    try {
      const blob = await mockConvert(file, selectedId, setProgress)
      const ext = selectedId
      const nameBase = file.name.replace(/\.[^.]+$/, '') || 'converted'
      const outName = `${nameBase}.${ext}`
      const url = URL.createObjectURL(blob)
      if (downloadUrl) URL.revokeObjectURL(downloadUrl)
      setDownloadUrl(url)
      setPhase('done')
      showToast('success', `Converted to ${outName} (demo)`)
      const a = document.createElement('a')
      a.href = url
      a.download = outName
      a.click()
    } catch {
      setPhase('ready')
      showToast('error', 'Conversion failed. Please try again.')
    }
  }

  const selectedOption = options.find((o) => o.id === selectedId)
  const outFileName =
    file && selectedId
      ? `${file.name.replace(/\.[^.]+$/, '') || 'converted'}.${selectedId}`
      : 'download'

  return (
    <div className="flex min-h-dvh flex-col bg-[#0f0f0f]">
      <input
        ref={inputRef}
        type="file"
        className="sr-only"
        aria-hidden
        tabIndex={-1}
        onChange={onInputChange}
      />

      <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-[#0f0f0f]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 text-sm font-bold text-white shadow-lg shadow-violet-900/40">
              CX
            </div>
            <span className="bg-gradient-to-r from-violet-400 to-blue-400 bg-clip-text text-xl font-bold tracking-tight text-transparent">
              ConvertX
            </span>
          </div>
          <Button
            type="button"
            size="sm"
            className="border-0 bg-gradient-to-r from-amber-400 to-orange-500 font-semibold text-neutral-900 shadow-md hover:from-amber-300 hover:to-orange-400"
            onClick={() => setSupportOpen(true)}
          >
            ☕ Support Me
          </Button>
        </div>
      </header>

      <SupportDialog open={supportOpen} onOpenChange={setSupportOpen} />

      {toast && (
        <div
          className={cn(
            'toast-enter fixed bottom-24 left-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 rounded-lg border px-4 py-3 text-center text-sm shadow-xl sm:bottom-8',
            toast.type === 'success'
              ? 'border-emerald-800/80 bg-emerald-950/95 text-emerald-100'
              : 'border-red-800/80 bg-red-950/95 text-red-100',
          )}
          role="status"
        >
          {toast.message}
        </div>
      )}

      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-8 sm:px-6 sm:py-12">
        {phase === 'idle' && !file && (
          <div className="flex flex-1 flex-col items-center justify-center py-6">
            <button
              type="button"
              onClick={openFilePicker}
              onDrop={onDrop}
              onDragEnter={onDragEnter}
              onDragLeave={onDragLeave}
              onDragOver={onDragOver}
              className={cn(
                'group relative w-full max-w-2xl cursor-pointer rounded-2xl border-2 border-dashed p-12 text-center transition-all duration-300 sm:p-16',
                isDragging
                  ? 'scale-[1.02] border-violet-500 bg-violet-950/40 shadow-[0_0_40px_rgba(139,92,246,0.25)]'
                  : 'border-neutral-700 bg-neutral-900/40 hover:border-violet-500/60 hover:bg-neutral-900/70',
              )}
            >
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 ring-1 ring-violet-500/30 transition-transform duration-300 group-hover:scale-110">
                <Upload className="h-8 w-8 text-violet-300" />
              </div>
              <p className="text-lg font-medium text-neutral-100 sm:text-xl">
                Upload any file to get started
              </p>
              <p className="mt-2 text-sm text-neutral-500">
                Drag and drop here, or click to browse
              </p>
            </button>
            <p className="mt-8 max-w-xl text-center text-xs leading-relaxed text-neutral-600">
              Supported formats: {SUPPORTED_FORMATS}
            </p>
          </div>
        )}

        {file && phase !== 'idle' && (
          <div className="flex flex-1 flex-col gap-8">
            <div className="flex flex-col gap-4 rounded-2xl border border-neutral-800 bg-[#141414] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div className="flex items-start gap-4">
                <TypeBadgeIcon kind={kind} />
                <div className="min-w-0 text-left">
                  <p className="truncate font-semibold text-neutral-100">{file.name}</p>
                  <p className="mt-1 text-sm text-neutral-500">
                    {formatBytes(file.size)} · {getDisplayTypeName(kind)}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {phase === 'done' && (
                  <Button type="button" variant="secondary" onClick={resetAll}>
                    <RefreshCw className="h-4 w-4" />
                    New file
                  </Button>
                )}
                {phase !== 'done' && (
                  <Button type="button" variant="ghost" onClick={openFilePicker}>
                    <ArrowLeft className="h-4 w-4" />
                    Change file
                  </Button>
                )}
              </div>
            </div>

            {kind === 'unknown' ? (
              <p className="text-center text-neutral-500">
                No conversion options for this file type. Upload a supported format.
              </p>
            ) : (
              <>
                <div>
                  <h2 className="mb-4 text-left text-lg font-semibold text-neutral-200">
                    Choose output format
                  </h2>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {options.map((opt) => {
                      const selected = selectedId === opt.id
                      return (
                        <div
                          key={opt.id}
                          className={cn(
                            'rounded-xl transition-all duration-200',
                            selected &&
                              'bg-gradient-to-br from-violet-500 via-violet-600 to-blue-600 p-[2px] shadow-[0_0_28px_rgba(139,92,246,0.35)]',
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedId(opt.id)
                              if (phase === 'done') setPhase('ready')
                            }}
                            disabled={phase === 'converting'}
                            className={cn(
                              'flex h-full w-full flex-col items-start gap-3 rounded-[10px] border bg-[#171717] p-5 text-left transition-colors duration-200',
                              selected
                                ? 'border-transparent bg-[#141414]'
                                : 'border-neutral-800 hover:border-violet-600/40 hover:bg-neutral-900',
                            )}
                          >
                            <FormatOptionIcon
                              iconKey={opt.icon}
                              className={cn(
                                'text-violet-400 transition-transform duration-200',
                                selected && 'scale-105 text-blue-400',
                              )}
                            />
                            <span className="font-semibold text-neutral-100">{opt.label}</span>
                            <span className="text-sm text-neutral-500">{opt.description}</span>
                          </button>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {selectedId && phase !== 'done' && (
                  <div className="flex flex-col items-stretch gap-4 sm:items-center">
                    <Button
                      type="button"
                      size="lg"
                      className="w-full max-w-md shadow-xl"
                      disabled={phase === 'converting'}
                      onClick={runConvert}
                    >
                      {phase === 'converting' ? (
                        <>
                          <Loader2 className="h-5 w-5 animate-spin" />
                          Converting…
                        </>
                      ) : (
                        <>Convert to {selectedOption?.label}</>
                      )}
                    </Button>
                    {phase === 'converting' && (
                      <div className="w-full max-w-md space-y-2">
                        <Progress value={progress} />
                        <p className="text-center text-xs text-neutral-500">
                          {Math.round(progress)}% complete
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {phase === 'done' && downloadUrl && (
                  <div className="flex flex-col items-center gap-4 rounded-2xl border border-emerald-900/50 bg-emerald-950/20 p-8">
                    <CheckCircle2 className="h-12 w-12 text-emerald-400" />
                    <p className="text-center font-medium text-emerald-100">
                      Conversion complete — your download should start automatically.
                    </p>
                    <Button asChild size="lg" variant="secondary" className="max-w-xs">
                      <a href={downloadUrl} download={outFileName}>
                        Download again
                      </a>
                    </Button>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </main>

      <footer className="mt-auto border-t border-neutral-800 py-6">
        <p className="text-center text-sm text-[#888888]">
          © Md Saiful Islam Masud 2026. All rights reserved.
        </p>
      </footer>
    </div>
  )
}
