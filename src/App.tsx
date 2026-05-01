import { type DragEvent, useEffect, useMemo, useRef, useState } from "react"
import {
  CheckCircle2,
  Copy,
  Download,
  FileUp,
  Loader2,
  RefreshCw,
  Sparkles,
  UploadCloud,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { AppToaster } from "@/components/ui/toaster"
import { useToast } from "@/components/ui/use-toast"
import { cn } from "@/lib/utils"

type FormatType = string

type FormatInfo = {
  description: string
  bestFor: string
}

type DownloadMeta = {
  url: string
  fileName: string
}

const CONVERSION_MAP: Record<FormatType, FormatType[]> = {
  PDF: ["DOCX", "PPTX", "XLSX", "JPG", "PNG", "TXT", "HTML"],
  DOCX: ["PDF", "TXT", "HTML"],
  PPTX: ["PDF", "JPG", "PNG"],
  XLSX: ["PDF", "CSV"],
  CSV: ["XLSX", "PDF"],
  JPG: ["PNG", "WEBP", "PDF", "SVG"],
  PNG: ["JPG", "WEBP", "PDF", "SVG"],
  WEBP: ["JPG", "PNG", "PDF"],
  HEIC: ["JPG", "PNG", "PDF"],
  SVG: ["PNG", "JPG", "PDF"],
  MP4: ["MP3", "GIF", "MOV", "AVI"],
  MP3: ["WAV", "AAC", "OGG"],
  WAV: ["MP3", "AAC", "OGG"],
  GIF: ["MP4", "PNG", "JPG"],
}

const FORMAT_DETAILS: Record<FormatType, FormatInfo> = {
  DOCX: { description: "Word Document", bestFor: "Best for editing reports and contracts." },
  PPTX: { description: "PowerPoint", bestFor: "Best for polished slide presentations." },
  XLSX: { description: "Excel Workbook", bestFor: "Best for spreadsheets and formulas." },
  JPG: { description: "JPEG Image", bestFor: "Best for photos and lightweight previews." },
  PNG: { description: "PNG Image", bestFor: "Best for transparency and crisp graphics." },
  TXT: { description: "Plain Text", bestFor: "Best for simple, lightweight text content." },
  HTML: { description: "HTML Page", bestFor: "Best for web-ready document output." },
  PDF: { description: "Portable Document", bestFor: "Best for fixed layout and sharing." },
  CSV: { description: "Comma-separated Values", bestFor: "Best for data exchange and analysis." },
  WEBP: { description: "WebP Image", bestFor: "Best for modern web image compression." },
  SVG: { description: "Scalable Vector", bestFor: "Best for logos and scalable illustrations." },
  MP3: { description: "MP3 Audio", bestFor: "Best for compressed audio playback." },
  MOV: { description: "QuickTime Video", bestFor: "Best for Apple video workflows." },
  AVI: { description: "AVI Video", bestFor: "Best for legacy video compatibility." },
  WAV: { description: "WAV Audio", bestFor: "Best for high-quality uncompressed audio." },
  AAC: { description: "AAC Audio", bestFor: "Best for efficient streaming quality." },
  OGG: { description: "OGG Audio", bestFor: "Best for open-source audio workflows." },
  GIF: { description: "GIF Animation", bestFor: "Best for looping short visual clips." },
  MP4: { description: "MP4 Video", bestFor: "Best for universal video playback." },
  HEIC: { description: "HEIC Image", bestFor: "Best for modern iPhone photo format." },
}

const MIME_MAP: Record<string, FormatType> = {
  "application/pdf": "PDF",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "text/csv": "CSV",
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WEBP",
  "image/heic": "HEIC",
  "image/svg+xml": "SVG",
  "video/mp4": "MP4",
  "audio/mpeg": "MP3",
  "audio/wav": "WAV",
  "audio/x-wav": "WAV",
  "image/gif": "GIF",
}

const OUTPUT_MIME_MAP: Record<string, string> = {
  DOCX: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  PPTX: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  XLSX: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  JPG: "image/jpeg",
  PNG: "image/png",
  TXT: "text/plain",
  HTML: "text/html",
  PDF: "application/pdf",
  CSV: "text/csv",
  WEBP: "image/webp",
  SVG: "image/svg+xml",
  MP3: "audio/mpeg",
  MOV: "video/quicktime",
  AVI: "video/x-msvideo",
  WAV: "audio/wav",
  AAC: "audio/aac",
  OGG: "audio/ogg",
  GIF: "image/gif",
  MP4: "video/mp4",
}

const PAYMENT_NUMBER = "01919142211"

function formatBytes(size: number) {
  if (size === 0) return "0 Bytes"
  const units = ["Bytes", "KB", "MB", "GB"]
  const idx = Math.min(Math.floor(Math.log(size) / Math.log(1024)), units.length - 1)
  const value = size / 1024 ** idx
  return `${value.toFixed(idx === 0 ? 0 : 2)} ${units[idx]}`
}

function normalizeFormat(rawFormat?: string | null) {
  if (!rawFormat) return null
  const normalized = rawFormat.trim().toUpperCase()
  if (normalized === "JPEG") return "JPG"
  return normalized
}

function detectFileType(file: File): FormatType | null {
  const extension = normalizeFormat(file.name.split(".").pop())
  if (extension && extension in CONVERSION_MAP) return extension

  const fromMime = MIME_MAP[file.type]
  if (fromMime) return fromMime

  return null
}

function formatBadgeColor(format: FormatType) {
  if (["PDF", "DOCX", "TXT", "HTML", "PPTX", "XLSX", "CSV"].includes(format)) {
    return "from-violet-500/20 to-blue-500/20 border-violet-400/40 text-violet-200"
  }

  if (["JPG", "PNG", "WEBP", "HEIC", "SVG", "GIF"].includes(format)) {
    return "from-emerald-500/20 to-cyan-500/20 border-emerald-400/40 text-emerald-100"
  }

  return "from-amber-500/20 to-orange-500/20 border-amber-300/40 text-amber-100"
}

function buildMockConvertedBlob(sourceFile: File, input: FormatType, output: FormatType) {
  const convertedText = [
    "ConvertX mock conversion output",
    `Source file: ${sourceFile.name}`,
    `Detected input format: ${input}`,
    `Requested output format: ${output}`,
    `Generated at: ${new Date().toISOString()}`,
    "",
    "This is a simulated conversion for UI demonstration purposes.",
  ].join("\n")

  return new Blob([convertedText], { type: OUTPUT_MIME_MAP[output] ?? "application/octet-stream" })
}

function App() {
  const { toast } = useToast()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [isSupportOpen, setIsSupportOpen] = useState(false)
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [detectedType, setDetectedType] = useState<FormatType | null>(null)
  const [selectedFormat, setSelectedFormat] = useState<FormatType | null>(null)
  const [isConverting, setIsConverting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [downloadMeta, setDownloadMeta] = useState<DownloadMeta | null>(null)

  const supportedInputFormats = useMemo(() => Object.keys(CONVERSION_MAP).sort(), [])
  const availableFormats = detectedType ? CONVERSION_MAP[detectedType] : []

  useEffect(
    () => () => {
      if (downloadMeta?.url) {
        URL.revokeObjectURL(downloadMeta.url)
      }
    },
    [downloadMeta],
  )

  const resetConversionState = () => {
    if (downloadMeta?.url) {
      URL.revokeObjectURL(downloadMeta.url)
    }

    setUploadedFile(null)
    setDetectedType(null)
    setSelectedFormat(null)
    setProgress(0)
    setIsConverting(false)
    setDownloadMeta(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  const triggerDownload = (fileData: DownloadMeta) => {
    const anchor = document.createElement("a")
    anchor.href = fileData.url
    anchor.download = fileData.fileName
    document.body.appendChild(anchor)
    anchor.click()
    document.body.removeChild(anchor)
  }

  const handleIncomingFile = (file: File) => {
    const format = detectFileType(file)

    if (!format) {
      toast({
        title: "Unsupported format",
        description: "ConvertX could not detect a compatible input format for this file.",
        variant: "destructive",
      })
      return
    }

    if (downloadMeta?.url) {
      URL.revokeObjectURL(downloadMeta.url)
      setDownloadMeta(null)
    }

    setUploadedFile(file)
    setDetectedType(format)
    setSelectedFormat(null)
    setProgress(0)
    setIsConverting(false)

    toast({
      title: "File ready",
      description: `${file.name} detected as ${format}. Choose an output format to continue.`,
    })
  }

  const onDrop = (event: DragEvent<HTMLElement>) => {
    event.preventDefault()
    setIsDragging(false)

    const droppedFile = event.dataTransfer.files?.[0]
    if (droppedFile) {
      handleIncomingFile(droppedFile)
    }
  }

  const onFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const nextFile = event.target.files?.[0]
    if (nextFile) {
      handleIncomingFile(nextFile)
    }
  }

  const handleConvert = () => {
    if (!uploadedFile || !detectedType || !selectedFormat || isConverting) return

    if (downloadMeta?.url) {
      URL.revokeObjectURL(downloadMeta.url)
      setDownloadMeta(null)
    }

    setIsConverting(true)
    setProgress(0)

    let current = 0
    const interval = window.setInterval(() => {
      current += Math.floor(Math.random() * 13) + 8
      if (current < 100) {
        setProgress(current)
        return
      }

      window.clearInterval(interval)
      setProgress(100)

      window.setTimeout(() => {
        const baseName = uploadedFile.name.replace(/\.[^/.]+$/, "") || "converted-file"
        const outputName = `${baseName}.${selectedFormat.toLowerCase()}`
        const convertedBlob = buildMockConvertedBlob(uploadedFile, detectedType, selectedFormat)
        const outputUrl = URL.createObjectURL(convertedBlob)
        const nextDownload = { fileName: outputName, url: outputUrl }
        setDownloadMeta(nextDownload)
        setIsConverting(false)
        triggerDownload(nextDownload)

        toast({
          title: "Conversion complete",
          description: `${outputName} was generated and downloaded automatically.`,
        })
      }, 380)
    }, 170)
  }

  const copyPaymentNumber = async (channel: "bKash" | "Nagad") => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER)
      toast({
        title: `${channel} number copied`,
        description: `Payment number ${PAYMENT_NUMBER} copied to clipboard.`,
      })
    } catch {
      toast({
        title: "Clipboard unavailable",
        description: "Unable to copy right now. Please copy manually.",
        variant: "destructive",
      })
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-zinc-50">
      <div className="flex min-h-screen flex-col">
        <header className="border-b border-white/10 bg-[#121212]/95 backdrop-blur">
          <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#7b4dff] to-[#4f8dff] text-sm font-bold text-white">
                CX
              </div>
              <div>
                <p className="text-lg font-semibold tracking-wide">ConvertX</p>
                <p className="text-xs text-zinc-400">Fast smart file conversions</p>
              </div>
            </div>

            <Dialog open={isSupportOpen} onOpenChange={setIsSupportOpen}>
              <DialogTrigger asChild>
                <Button variant="support" className="gap-2 text-sm font-semibold">
                  ☕ Support Me
                </Button>
              </DialogTrigger>

              <DialogContent className="max-w-xl">
                <DialogHeader>
                  <DialogTitle>Support This Project ☕</DialogTitle>
                  <DialogDescription>
                    If ConvertX helped you, consider buying me a coffee!
                  </DialogDescription>
                </DialogHeader>

                <div className="grid gap-4 md:grid-cols-2">
                  <Card className="border-0 bg-[#E2136E] text-white">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">bKash</CardTitle>
                      <CardDescription className="text-white/80">Send Money</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="font-mono text-xl tracking-wide">{PAYMENT_NUMBER}</p>
                      <Button
                        variant="secondary"
                        className="w-full bg-white/20 text-white hover:bg-white/30"
                        onClick={() => copyPaymentNumber("bKash")}
                      >
                        <Copy className="h-4 w-4" />
                        Copy number
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-0 bg-[#F05829] text-white">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg">Nagad</CardTitle>
                      <CardDescription className="text-white/80">Send Money</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="font-mono text-xl tracking-wide">{PAYMENT_NUMBER}</p>
                      <Button
                        variant="secondary"
                        className="w-full bg-white/20 text-white hover:bg-white/30"
                        onClick={() => copyPaymentNumber("Nagad")}
                      >
                        <Copy className="h-4 w-4" />
                        Copy number
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <p className="rounded-md border border-white/10 bg-black/20 p-3 text-sm text-zinc-300">
                  After sending, you can email us at: <span className="text-white">your.email@example.com</span>
                </p>
              </DialogContent>
            </Dialog>
          </nav>
        </header>

        <main className="mx-auto flex w-full max-w-6xl flex-1 px-4 py-8 sm:py-10">
          <section className="w-full space-y-7">
            {!uploadedFile ? (
              <Card className="border-dashed border-zinc-700/80 bg-[#141414]">
                <CardContent className="p-6 sm:p-8">
                  <input
                    ref={fileInputRef}
                    type="file"
                    className="hidden"
                    onChange={onFileChange}
                    aria-label="Upload file"
                  />

                  <button
                    type="button"
                    className={cn(
                      "group flex min-h-[280px] w-full flex-col items-center justify-center rounded-xl border-2 border-dashed px-5 text-center transition-all duration-300",
                      isDragging
                        ? "border-[#7b4dff] bg-[#7b4dff]/10 shadow-glow"
                        : "border-zinc-700 bg-[#111111] hover:border-[#4f8dff]/80 hover:bg-[#171717]",
                    )}
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(event) => {
                      event.preventDefault()
                      setIsDragging(true)
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={onDrop}
                  >
                    <UploadCloud className="mb-4 h-14 w-14 text-zinc-400 transition-colors group-hover:text-violet-300" />
                    <h1 className="text-2xl font-bold text-white sm:text-3xl">Upload any file to get started</h1>
                    <p className="mt-3 max-w-xl text-sm text-zinc-400 sm:text-base">
                      Drag and drop here, or click to browse. ConvertX instantly detects file type and only shows
                      compatible conversion formats.
                    </p>
                  </button>

                  <div className="mt-6">
                    <p className="mb-3 text-sm font-medium text-zinc-300">Supported input formats</p>
                    <div className="flex flex-wrap gap-2">
                      {supportedInputFormats.map((format) => (
                        <span
                          key={format}
                          className={cn(
                            "rounded-md border bg-gradient-to-br px-2.5 py-1 text-xs font-semibold tracking-wide",
                            formatBadgeColor(format),
                          )}
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <>
                <Card className="bg-[#141414]">
                  <CardHeader className="pb-4">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div
                          className={cn(
                            "flex h-12 w-12 items-center justify-center rounded-xl border bg-gradient-to-br text-xs font-bold tracking-wider",
                            formatBadgeColor(detectedType ?? "PDF"),
                          )}
                        >
                          {detectedType}
                        </div>
                        <div className="space-y-1">
                          <CardTitle className="text-xl">{uploadedFile.name}</CardTitle>
                          <CardDescription>
                            {formatBytes(uploadedFile.size)} • Detected type:{" "}
                            <span className="font-semibold text-violet-300">{detectedType}</span>
                          </CardDescription>
                        </div>
                      </div>

                      <Button
                        variant="outline"
                        className="gap-2 border-zinc-600 hover:border-zinc-500"
                        onClick={resetConversionState}
                      >
                        <RefreshCw className="h-4 w-4" />
                        Upload new file
                      </Button>
                    </div>
                  </CardHeader>
                </Card>

                <Card className="bg-[#141414]">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-xl">Choose output format</CardTitle>
                    <CardDescription>
                      Showing only compatible conversions for <span className="font-semibold">{detectedType}</span>.
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-5">
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      {availableFormats.map((format) => {
                        const isSelected = selectedFormat === format
                        const formatInfo = FORMAT_DETAILS[format]

                        return (
                          <button
                            key={format}
                            type="button"
                            onClick={() => setSelectedFormat(format)}
                            className={cn(
                              "group relative overflow-hidden rounded-xl border p-4 text-left transition-all duration-300",
                              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400",
                              isSelected
                                ? "animate-pulse-glow border-violet-400/80 bg-gradient-to-br from-[#7b4dff]/20 to-[#4f8dff]/20 shadow-glow"
                                : "border-zinc-700 bg-[#111111] hover:-translate-y-0.5 hover:border-zinc-500 hover:bg-[#1a1a1a]",
                            )}
                          >
                            <div className="mb-3 flex items-center justify-between">
                              <div
                                className={cn(
                                  "rounded-lg border px-2.5 py-1 text-xs font-bold tracking-wider",
                                  formatBadgeColor(format),
                                )}
                              >
                                {format}
                              </div>
                              {isSelected ? (
                                <CheckCircle2 className="h-5 w-5 text-violet-300" />
                              ) : (
                                <Sparkles className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-blue-300" />
                              )}
                            </div>
                            <p className="text-sm font-semibold text-white">{formatInfo?.description ?? format}</p>
                            <p className="mt-1 text-xs text-zinc-400">{formatInfo?.bestFor ?? "Best for quick conversion."}</p>
                          </button>
                        )
                      })}
                    </div>

                    {selectedFormat && (
                      <div className="space-y-4">
                        <Button
                          size="lg"
                          className="h-14 w-full gap-2 text-lg font-semibold md:w-auto"
                          disabled={isConverting}
                          onClick={handleConvert}
                        >
                          {isConverting ? (
                            <>
                              <Loader2 className="h-5 w-5 animate-spin" />
                              Converting...
                            </>
                          ) : (
                            <>
                              <FileUp className="h-5 w-5" />
                              Convert to {selectedFormat}
                            </>
                          )}
                        </Button>

                        {isConverting && (
                          <div className="space-y-2">
                            <Progress value={progress} />
                            <p className="text-sm text-zinc-400">Processing conversion... {Math.min(progress, 100)}%</p>
                          </div>
                        )}
                      </div>
                    )}

                    {downloadMeta && !isConverting && (
                      <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-4">
                        <p className="mb-3 flex items-center gap-2 text-sm font-medium text-emerald-200">
                          <CheckCircle2 className="h-4 w-4" />
                          Conversion successful! Your file was downloaded automatically.
                        </p>
                        <div className="flex flex-wrap gap-3">
                          <Button className="gap-2" onClick={() => triggerDownload(downloadMeta)}>
                            <Download className="h-4 w-4" />
                            Download again
                          </Button>
                          <Button variant="outline" className="gap-2 border-zinc-600" onClick={resetConversionState}>
                            <RefreshCw className="h-4 w-4" />
                            Convert another file
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </>
            )}
          </section>
        </main>

        <footer className="border-t border-white/10 py-5">
          <p className="text-center text-sm text-[#888888]">© Md Saiful Islam Masud 2026. All rights reserved.</p>
        </footer>
      </div>

      <AppToaster />
    </div>
  )
}

export default App
