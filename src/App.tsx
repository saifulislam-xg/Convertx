import { useCallback, useEffect, useRef, useState } from 'react'
import { Sparkles, Download, ArrowRight, CheckCircle2 } from 'lucide-react'

import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { DropZone } from '@/components/DropZone'
import { FileInfo } from '@/components/FileInfo'
import { FormatGrid } from '@/components/FormatGrid'
import { ConvertProgress } from '@/components/ConvertProgress'
import { SupportModal } from '@/components/SupportModal'
import { Button } from '@/components/ui/Button'
import { ToastProvider, useToast } from '@/components/ui/Toast'

import {
  detectFormat,
  FORMATS,
  CONVERSION_OPTIONS,
  type FormatId,
} from '@/lib/formats'
import {
  buildConvertedBlob,
  buildConvertedFileName,
  triggerDownload,
} from '@/lib/mockConvert'

type Stage = 'idle' | 'ready' | 'converting' | 'done'

export default function App() {
  return (
    <ToastProvider>
      <ConvertXApp />
    </ToastProvider>
  )
}

function ConvertXApp() {
  const [file, setFile] = useState<File | null>(null)
  const [sourceFormat, setSourceFormat] = useState<FormatId | null>(null)
  const [target, setTarget] = useState<FormatId | null>(null)
  const [stage, setStage] = useState<Stage>('idle')
  const [progress, setProgress] = useState(0)
  const [supportOpen, setSupportOpen] = useState(false)
  const progressTimer = useRef<number | null>(null)
  const toast = useToast()

  useEffect(() => {
    return () => {
      if (progressTimer.current) window.clearInterval(progressTimer.current)
    }
  }, [])

  const handleFile = useCallback(
    (f: File) => {
      const detected = detectFormat(f)
      if (!detected) {
        toast.error(
          'Unsupported file type',
          `We don't recognize ${f.name}. Try a PDF, image, audio, or video file.`,
        )
        return
      }
      const options = CONVERSION_OPTIONS[detected] ?? []
      if (options.length === 0) {
        toast.error(
          'No conversions available',
          `${FORMATS[detected].name} can't be converted to other formats yet.`,
        )
        return
      }
      setFile(f)
      setSourceFormat(detected)
      setTarget(null)
      setProgress(0)
      setStage('ready')
      toast.info(
        `${FORMATS[detected].name} detected`,
        `Pick from ${options.length} conversion option${options.length === 1 ? '' : 's'} below.`,
      )
    },
    [toast],
  )

  const handleConvert = useCallback(() => {
    if (!file || !sourceFormat || !target) return
    setStage('converting')
    setProgress(0)

    const start = performance.now()
    const duration = 1800 + Math.random() * 1200

    if (progressTimer.current) window.clearInterval(progressTimer.current)
    progressTimer.current = window.setInterval(() => {
      const elapsed = performance.now() - start
      const ratio = Math.min(1, elapsed / duration)
      const eased = 1 - Math.pow(1 - ratio, 2)
      const next = Math.min(99, Math.round(eased * 100))
      setProgress(next)

      if (ratio >= 1) {
        if (progressTimer.current) {
          window.clearInterval(progressTimer.current)
          progressTimer.current = null
        }
        setProgress(100)
        setStage('done')
        toast.success(
          'Conversion complete',
          `${FORMATS[sourceFormat].name} → ${FORMATS[target].name}`,
        )
      }
    }, 80)
  }, [file, sourceFormat, target, toast])

  const handleDownload = useCallback(() => {
    if (!file || !target) return
    try {
      const blob = buildConvertedBlob(file, target)
      const name = buildConvertedFileName(file, target)
      triggerDownload(blob, name)
      toast.success('Download started', name)
    } catch {
      toast.error('Download failed', 'Please try again in a moment.')
    }
  }, [file, target, toast])

  const handleReset = useCallback(() => {
    if (progressTimer.current) {
      window.clearInterval(progressTimer.current)
      progressTimer.current = null
    }
    setFile(null)
    setSourceFormat(null)
    setTarget(null)
    setProgress(0)
    setStage('idle')
  }, [])

  return (
    <div className="flex min-h-full flex-col">
      <Navbar onSupportClick={() => setSupportOpen(true)} />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        {stage === 'idle' && <Hero />}

        <div className="mt-2">
          {stage === 'idle' ? (
            <DropZone onFile={handleFile} />
          ) : (
            <ConversionPanel
              file={file!}
              sourceFormat={sourceFormat!}
              target={target}
              setTarget={setTarget}
              stage={stage}
              progress={progress}
              onConvert={handleConvert}
              onDownload={handleDownload}
              onReset={handleReset}
            />
          )}
        </div>
      </main>

      <Footer />

      <SupportModal open={supportOpen} onClose={() => setSupportOpen(false)} />
    </div>
  )
}

function Hero() {
  return (
    <section className="mb-10 text-center animate-fade-in">
      <span className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 text-xs font-medium text-zinc-300">
        <Sparkles className="h-3.5 w-3.5 text-purple-400" />
        Smart format detection
      </span>
      <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-zinc-100 sm:text-6xl">
        Convert <span className="gradient-text">any file</span>,
        <br className="hidden sm:inline" /> instantly.
      </h1>
      <p className="mx-auto mt-4 max-w-xl text-base text-zinc-400 sm:text-lg">
        Drop a file. We&rsquo;ll detect the type and show only the conversions
        that make sense.
      </p>
    </section>
  )
}

interface ConversionPanelProps {
  file: File
  sourceFormat: FormatId
  target: FormatId | null
  setTarget: (id: FormatId) => void
  stage: Stage
  progress: number
  onConvert: () => void
  onDownload: () => void
  onReset: () => void
}

function ConversionPanel({
  file,
  sourceFormat,
  target,
  setTarget,
  stage,
  progress,
  onConvert,
  onDownload,
  onReset,
}: ConversionPanelProps) {
  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <FileInfo file={file} format={sourceFormat} onReset={onReset} />

      {stage === 'ready' && (
        <FormatGrid
          source={sourceFormat}
          selected={target}
          onSelect={setTarget}
        />
      )}

      {stage === 'ready' && (
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:justify-between">
          <p className="text-sm text-zinc-400">
            {target ? (
              <>
                Convert{' '}
                <span className="font-semibold text-zinc-200">
                  {FORMATS[sourceFormat].name}
                </span>{' '}
                <ArrowRight className="inline h-3.5 w-3.5 mx-1 -mt-0.5" />
                <span className="font-semibold text-zinc-200">
                  {FORMATS[target].name}
                </span>
              </>
            ) : (
              'Select an output format above to continue.'
            )}
          </p>
          <Button
            size="lg"
            disabled={!target}
            onClick={onConvert}
            className="w-full sm:w-auto"
          >
            <Sparkles className="h-4 w-4" />
            Convert now
          </Button>
        </div>
      )}

      {stage === 'converting' && (
        <ConvertProgress
          progress={progress}
          label={
            target
              ? `Converting to ${FORMATS[target].name}…`
              : 'Converting your file…'
          }
        />
      )}

      {stage === 'done' && target && (
        <div className="flex flex-col items-center gap-5 rounded-2xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.06] to-transparent p-8 text-center animate-scale-in">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
            <CheckCircle2 className="h-9 w-9" strokeWidth={2} />
          </div>
          <div>
            <h3 className="text-xl font-semibold text-zinc-100">
              Your file is ready
            </h3>
            <p className="mt-1 text-sm text-zinc-400">
              {FORMATS[sourceFormat].name} → {FORMATS[target].name} ·{' '}
              {file.name.replace(/\.[^/.]+$/, '')}.{FORMATS[target].ext}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button size="lg" onClick={onDownload}>
              <Download className="h-4 w-4" />
              Download {FORMATS[target].name}
            </Button>
            <Button variant="outline" size="lg" onClick={onReset}>
              Convert another file
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
