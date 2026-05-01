import { useEffect, useMemo, useRef, useState } from "react";
import type { ChangeEvent, DragEvent } from "react";
import {
  ArrowDownToLine,
  AudioLines,
  Copy,
  CupSoda,
  FileArchive,
  FileAudio,
  FileImage,
  FileJson,
  FileSpreadsheet,
  FileText,
  FileType,
  FileVideo,
  FileWarning,
  ImageIcon,
  LoaderCircle,
  Presentation,
  RefreshCcw,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { toast, Toaster } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

type SupportedFormat =
  | "pdf"
  | "docx"
  | "pptx"
  | "xlsx"
  | "csv"
  | "jpg"
  | "png"
  | "webp"
  | "heic"
  | "svg"
  | "mp4"
  | "mp3"
  | "wav"
  | "gif";

type ConversionOption = {
  format: string;
  label: string;
  description: string;
  icon: typeof FileType;
};

const CONVERSION_MAP: Record<SupportedFormat, ConversionOption[]> = {
  pdf: [
    { format: "docx", label: "Word (DOCX)", description: "Best for editable documents.", icon: FileText },
    { format: "pptx", label: "PowerPoint (PPTX)", description: "Great for turning pages into slides.", icon: Presentation },
    { format: "xlsx", label: "Excel (XLSX)", description: "Useful for extracting tables and data.", icon: FileSpreadsheet },
    { format: "jpg", label: "JPG", description: "Ideal for lightweight page previews.", icon: FileImage },
    { format: "png", label: "PNG", description: "Sharp page images with transparency support.", icon: ImageIcon },
    { format: "txt", label: "TXT", description: "Plain text for quick copying and reuse.", icon: FileText },
    { format: "html", label: "HTML", description: "Web-ready content for sharing online.", icon: FileJson },
  ],
  docx: [
    { format: "pdf", label: "PDF", description: "Best for preserving layout and sharing.", icon: FileType },
    { format: "txt", label: "TXT", description: "Extract clean text without formatting.", icon: FileText },
    { format: "html", label: "HTML", description: "Convert docs into browser-friendly pages.", icon: FileJson },
  ],
  pptx: [
    { format: "pdf", label: "PDF", description: "Bundle slides into a portable document.", icon: FileType },
    { format: "jpg", label: "JPG", description: "Export each slide as a compact image.", icon: FileImage },
    { format: "png", label: "PNG", description: "Preserve slide visuals with crisp images.", icon: ImageIcon },
  ],
  xlsx: [
    { format: "pdf", label: "PDF", description: "Turn worksheets into printable reports.", icon: FileType },
    { format: "csv", label: "CSV", description: "Flatten spreadsheet data for imports.", icon: FileSpreadsheet },
  ],
  csv: [
    { format: "xlsx", label: "XLSX", description: "Open data in a richer spreadsheet format.", icon: FileSpreadsheet },
    { format: "pdf", label: "PDF", description: "Create a shareable table snapshot.", icon: FileType },
  ],
  jpg: [
    { format: "png", label: "PNG", description: "Sharper output with lossless quality.", icon: ImageIcon },
    { format: "webp", label: "WEBP", description: "Reduce size for faster web delivery.", icon: FileImage },
    { format: "pdf", label: "PDF", description: "Wrap the image into a printable document.", icon: FileType },
    { format: "svg", label: "SVG", description: "Use when you need scalable vector output.", icon: Sparkles },
  ],
  png: [
    { format: "jpg", label: "JPG", description: "Smaller image files for easy sharing.", icon: FileImage },
    { format: "webp", label: "WEBP", description: "Modern compression for the web.", icon: FileImage },
    { format: "pdf", label: "PDF", description: "Embed the image into a portable file.", icon: FileType },
    { format: "svg", label: "SVG", description: "Convert artwork into scalable graphics.", icon: Sparkles },
  ],
  webp: [
    { format: "jpg", label: "JPG", description: "Popular image format for compatibility.", icon: FileImage },
    { format: "png", label: "PNG", description: "Keep a cleaner image with wide support.", icon: ImageIcon },
    { format: "pdf", label: "PDF", description: "Package the image into a document.", icon: FileType },
  ],
  heic: [
    { format: "jpg", label: "JPG", description: "Best for everyday sharing and editing.", icon: FileImage },
    { format: "png", label: "PNG", description: "Maintain better quality for design work.", icon: ImageIcon },
    { format: "pdf", label: "PDF", description: "Save the photo into a portable document.", icon: FileType },
  ],
  svg: [
    { format: "png", label: "PNG", description: "Rasterize graphics for easy previews.", icon: ImageIcon },
    { format: "jpg", label: "JPG", description: "Create compact image exports.", icon: FileImage },
    { format: "pdf", label: "PDF", description: "Prepare vector art for printing.", icon: FileType },
  ],
  mp4: [
    { format: "mp3", label: "MP3", description: "Extract audio for podcasts or music.", icon: FileAudio },
    { format: "gif", label: "GIF", description: "Turn moments into looping animations.", icon: FileImage },
    { format: "mov", label: "MOV", description: "Use for Apple-friendly video editing.", icon: FileVideo },
    { format: "avi", label: "AVI", description: "Good for legacy playback workflows.", icon: FileVideo },
  ],
  mp3: [
    { format: "wav", label: "WAV", description: "Best for lossless audio editing.", icon: AudioLines },
    { format: "aac", label: "AAC", description: "Efficient audio for streaming devices.", icon: FileAudio },
    { format: "ogg", label: "OGG", description: "Open audio format for web playback.", icon: FileAudio },
  ],
  wav: [
    { format: "mp3", label: "MP3", description: "Smaller audio size for distribution.", icon: FileAudio },
    { format: "aac", label: "AAC", description: "Great balance of quality and size.", icon: FileAudio },
    { format: "ogg", label: "OGG", description: "Flexible format for open platforms.", icon: FileAudio },
  ],
  gif: [
    { format: "mp4", label: "MP4", description: "Convert loops into efficient video.", icon: FileVideo },
    { format: "png", label: "PNG", description: "Save frames as high-quality stills.", icon: ImageIcon },
    { format: "jpg", label: "JPG", description: "Export quick image snapshots.", icon: FileImage },
  ],
};

const FORMAT_META: Record<
  SupportedFormat,
  { label: string; icon: typeof FileType; color: string; mimeHints: string[] }
> = {
  pdf: { label: "PDF", icon: FileType, color: "from-red-500/25 to-orange-500/20", mimeHints: ["application/pdf"] },
  docx: {
    label: "DOCX",
    icon: FileText,
    color: "from-sky-500/25 to-blue-500/20",
    mimeHints: ["application/vnd.openxmlformats-officedocument.wordprocessingml.document"],
  },
  pptx: {
    label: "PPTX",
    icon: Presentation,
    color: "from-orange-500/25 to-amber-500/20",
    mimeHints: ["application/vnd.openxmlformats-officedocument.presentationml.presentation"],
  },
  xlsx: {
    label: "XLSX",
    icon: FileSpreadsheet,
    color: "from-emerald-500/25 to-green-500/20",
    mimeHints: ["application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"],
  },
  csv: { label: "CSV", icon: FileSpreadsheet, color: "from-lime-500/25 to-emerald-500/20", mimeHints: ["text/csv"] },
  jpg: { label: "JPG", icon: FileImage, color: "from-fuchsia-500/25 to-purple-500/20", mimeHints: ["image/jpeg"] },
  png: { label: "PNG", icon: ImageIcon, color: "from-violet-500/25 to-blue-500/20", mimeHints: ["image/png"] },
  webp: { label: "WEBP", icon: FileImage, color: "from-cyan-500/25 to-sky-500/20", mimeHints: ["image/webp"] },
  heic: { label: "HEIC", icon: FileImage, color: "from-slate-500/25 to-zinc-500/20", mimeHints: ["image/heic", "image/heif"] },
  svg: { label: "SVG", icon: Sparkles, color: "from-teal-500/25 to-cyan-500/20", mimeHints: ["image/svg+xml"] },
  mp4: { label: "MP4", icon: FileVideo, color: "from-indigo-500/25 to-blue-500/20", mimeHints: ["video/mp4"] },
  mp3: { label: "MP3", icon: FileAudio, color: "from-purple-500/25 to-indigo-500/20", mimeHints: ["audio/mpeg"] },
  wav: { label: "WAV", icon: AudioLines, color: "from-violet-500/25 to-purple-500/20", mimeHints: ["audio/wav", "audio/x-wav"] },
  gif: { label: "GIF", icon: FileImage, color: "from-pink-500/25 to-fuchsia-500/20", mimeHints: ["image/gif"] },
};

const SUPPORTED_FORMATS = Object.values(FORMAT_META).map((format) => format.label);

const DONATION_NUMBER = "01919142211";

function formatFileSize(size: number) {
  if (size < 1024) return `${size} B`;
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`;
  if (size < 1024 * 1024 * 1024) return `${(size / (1024 * 1024)).toFixed(1)} MB`;
  return `${(size / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

function detectFormat(file: File): SupportedFormat | null {
  const extension = file.name.split(".").pop()?.toLowerCase() as SupportedFormat | undefined;

  if (extension && extension in CONVERSION_MAP) {
    return extension;
  }

  const mimeType = file.type.toLowerCase();
  const match = (Object.entries(FORMAT_META) as [SupportedFormat, (typeof FORMAT_META)[SupportedFormat]][]).find(([, meta]) =>
    meta.mimeHints.some((hint) => hint === mimeType),
  );

  return match?.[0] ?? null;
}

function createDownloadBlob(fileName: string, sourceFormat: SupportedFormat, targetFormat: string) {
  const content = [
    "ConvertX mock conversion result",
    `Original file: ${fileName}`,
    `Detected type: ${sourceFormat.toUpperCase()}`,
    `Converted to: ${targetFormat.toUpperCase()}`,
    "",
    "This demo simulates a successful conversion workflow.",
  ].join("\n");

  return new Blob([content], { type: "text/plain;charset=utf-8" });
}

export default function App() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [detectedFormat, setDetectedFormat] = useState<SupportedFormat | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [downloadName, setDownloadName] = useState<string | null>(null);
  const [isComplete, setIsComplete] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const conversionOptions = useMemo(() => {
    if (!detectedFormat) return [];
    return CONVERSION_MAP[detectedFormat];
  }, [detectedFormat]);

  useEffect(() => {
    return () => {
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
      }
    };
  }, [downloadUrl]);

  useEffect(() => {
    if (!isComplete || !downloadUrl) return;

    const timer = window.setTimeout(() => {
      const link = document.createElement("a");
      link.href = downloadUrl;
      link.download = downloadName ?? "convertx-output.txt";
      link.click();
    }, 450);

    return () => window.clearTimeout(timer);
  }, [downloadName, downloadUrl, isComplete]);

  const handleFile = (file: File | null) => {
    if (!file) return;

    const format = detectFormat(file);

    if (!format) {
      toast.error("Unsupported file type. Please upload a supported format.");
      setUploadedFile(file);
      setDetectedFormat(null);
      setSelectedFormat(null);
      setIsComplete(false);
      setProgress(0);
      if (downloadUrl) {
        URL.revokeObjectURL(downloadUrl);
        setDownloadUrl(null);
      }
      setDownloadName(null);
      return;
    }

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    setUploadedFile(file);
    setDetectedFormat(format);
    setSelectedFormat(null);
    setIsConverting(false);
    setProgress(0);
    setIsComplete(false);
    setDownloadName(null);
    toast.success(`${file.name} detected as ${FORMAT_META[format].label}.`);
  };

  const handleFileInput = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    handleFile(file);
  };

  const onDragOver = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const onDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    handleFile(file);
  };

  const resetFlow = () => {
    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
    }

    setUploadedFile(null);
    setDetectedFormat(null);
    setSelectedFormat(null);
    setIsDragging(false);
    setIsConverting(false);
    setProgress(0);
    setDownloadUrl(null);
    setDownloadName(null);
    setIsComplete(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleConvert = () => {
    if (!uploadedFile || !detectedFormat || !selectedFormat) return;

    if (downloadUrl) {
      URL.revokeObjectURL(downloadUrl);
      setDownloadUrl(null);
    }

    setIsConverting(true);
    setIsComplete(false);
    setProgress(0);

    const steps = [14, 27, 41, 56, 73, 88, 100];
    steps.forEach((value, index) => {
      window.setTimeout(() => {
        setProgress(value);

        if (index === steps.length - 1) {
          const baseName = uploadedFile.name.replace(/\.[^.]+$/, "");
          const blob = createDownloadBlob(uploadedFile.name, detectedFormat, selectedFormat);
          const nextDownloadUrl = URL.createObjectURL(blob);

          setDownloadUrl(nextDownloadUrl);
          setDownloadName(`${baseName}.${selectedFormat}`);
          setIsConverting(false);
          setIsComplete(true);
          toast.success(`${uploadedFile.name} converted to ${selectedFormat.toUpperCase()}.`);
        }
      }, index * 380);
    });
  };

  const copyNumber = async (provider: "bKash" | "Nagad") => {
    try {
      await navigator.clipboard.writeText(DONATION_NUMBER);
      toast.success(`${provider} number copied.`);
    } catch {
      toast.error("Copy failed. Please copy the number manually.");
    }
  };

  const canConvert = Boolean(uploadedFile && detectedFormat && selectedFormat && !isConverting);
  const fileMeta = detectedFormat ? FORMAT_META[detectedFormat] : null;
  const FileIcon = fileMeta?.icon ?? FileArchive;

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-[-12rem] h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(139,92,246,0.28),_transparent_62%)] blur-3xl" />
        <div className="absolute bottom-[-10rem] right-[-6rem] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,_rgba(59,130,246,0.24),_transparent_60%)] blur-3xl" />
      </div>

      <Toaster
        theme="dark"
        position="top-center"
        toastOptions={{
          className: "!border-white/10 !bg-zinc-950 !text-white",
        }}
      />

      <header className="sticky top-0 z-20 border-b border-white/10 bg-[#111111]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-[0_0_30px_rgba(79,70,229,0.45)]">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold tracking-wide">ConvertX</p>
              <p className="text-xs text-zinc-400">Smart file conversion, instantly</p>
            </div>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button className="rounded-full bg-gradient-to-r from-amber-400 via-orange-400 to-yellow-500 px-5 text-black shadow-[0_10px_35px_rgba(251,191,36,0.3)] hover:from-amber-300 hover:to-yellow-400">
                <CupSoda className="mr-2 h-4 w-4" />
                <span>☕ Support Me</span>
              </Button>
            </DialogTrigger>
            <DialogContent className="border-white/10 bg-[#161616] text-white sm:max-w-[560px]">
              <DialogHeader>
                <DialogTitle className="text-2xl font-semibold">Support This Project ☕</DialogTitle>
                <DialogDescription className="mt-2 text-sm text-zinc-400">
                  If ConvertX helped you, consider buying me a coffee!
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4 pt-2 md:grid-cols-2">
                <Card className="border-0 bg-[#E2136E] text-white">
                  <CardContent className="space-y-4 p-5">
                    <div className="space-y-1">
                      <p className="text-xl font-semibold">bKash</p>
                      <p className="text-sm text-white/80">Send Money</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/70">Number</p>
                      <p className="mt-1 text-lg font-medium">{DONATION_NUMBER}</p>
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      className="w-full border border-white/20 bg-white/15 text-white hover:bg-white/25"
                      onClick={() => copyNumber("bKash")}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy number
                    </Button>
                  </CardContent>
                </Card>

                <Card className="border-0 bg-[#F05829] text-white">
                  <CardContent className="space-y-4 p-5">
                    <div className="space-y-1">
                      <p className="text-xl font-semibold">Nagad</p>
                      <p className="text-sm text-white/80">Send Money</p>
                    </div>
                    <div>
                      <p className="text-xs uppercase tracking-[0.2em] text-white/70">Number</p>
                      <p className="mt-1 text-lg font-medium">{DONATION_NUMBER}</p>
                    </div>
                    <Button
                      type="button"
                      variant="secondary"
                      className="w-full border border-white/20 bg-white/15 text-white hover:bg-white/25"
                      onClick={() => copyNumber("Nagad")}
                    >
                      <Copy className="mr-2 h-4 w-4" />
                      Copy number
                    </Button>
                  </CardContent>
                </Card>
              </div>

              <p className="text-sm text-zinc-400">
                After sending, you can email us at:{" "}
                <a className="text-violet-300 transition hover:text-violet-200" href="mailto:your-email@example.com">
                  your-email@example.com
                </a>
              </p>
            </DialogContent>
          </Dialog>
        </div>
      </header>

      <main className="mx-auto flex min-h-[calc(100vh-141px)] w-full max-w-7xl flex-col px-4 py-10 sm:px-6 lg:px-8">
        <section className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8">
          <div className="space-y-4 text-center">
            <div className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-zinc-300">
              Dark conversion workspace
            </div>
            <h1 className="text-4xl font-semibold tracking-tight text-white md:text-6xl">
              Convert files in one clean, focused flow.
            </h1>
            <p className="mx-auto max-w-2xl text-base leading-7 text-zinc-400 md:text-lg">
              Drop in a file, let ConvertX detect it instantly, then choose from only the formats that actually fit.
            </p>
          </div>

          <Card className="overflow-hidden border-white/10 bg-white/[0.03] shadow-[0_20px_80px_rgba(2,6,23,0.55)] backdrop-blur-xl">
            <CardContent className="p-5 sm:p-8">
              <div
                onDragOver={onDragOver}
                onDragLeave={onDragLeave}
                onDrop={onDrop}
                onClick={() => fileInputRef.current?.click()}
                className={cn(
                  "group relative flex min-h-[280px] cursor-pointer flex-col items-center justify-center rounded-[28px] border border-dashed px-6 py-12 text-center transition duration-300",
                  isDragging
                    ? "border-violet-400 bg-violet-500/10 shadow-[0_0_0_1px_rgba(139,92,246,0.45),0_0_40px_rgba(59,130,246,0.2)]"
                    : "border-white/12 bg-[#121212] hover:border-violet-400/60 hover:bg-white/[0.04]",
                )}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileInput}
                  accept=".pdf,.docx,.pptx,.xlsx,.csv,.jpg,.jpeg,.png,.webp,.heic,.svg,.mp4,.mp3,.wav,.gif"
                />

                {!uploadedFile ? (
                  <>
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-200 shadow-[0_0_35px_rgba(79,70,229,0.3)]">
                      <UploadCloud className="h-9 w-9" />
                    </div>
                    <h2 className="text-2xl font-semibold text-white">Upload any file to get started</h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
                      Drag and drop here, or click to browse. ConvertX will detect the file type instantly and show compatible outputs only.
                    </p>
                    <div className="mt-8 flex max-w-3xl flex-wrap justify-center gap-2">
                      {SUPPORTED_FORMATS.map((format) => (
                        <span
                          key={format}
                          className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-zinc-300"
                        >
                          {format}
                        </span>
                      ))}
                    </div>
                  </>
                ) : (
                  <div className="flex w-full flex-col gap-6 text-left">
                    <div className="flex flex-col gap-4 rounded-[24px] border border-white/10 bg-black/20 p-5 sm:flex-row sm:items-center sm:justify-between">
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br shadow-[0_0_30px_rgba(79,70,229,0.3)]",
                            fileMeta?.color ?? "from-zinc-700 to-zinc-800",
                          )}
                        >
                          <FileIcon className="h-8 w-8 text-white" />
                        </div>
                        <div className="space-y-1">
                          <p className="max-w-[17rem] truncate text-lg font-semibold text-white sm:max-w-md">
                            {uploadedFile.name}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-zinc-400">
                            <span>{formatFileSize(uploadedFile.size)}</span>
                            <span className="hidden text-zinc-600 sm:inline">•</span>
                            <span>Detected type: {fileMeta?.label ?? "Unsupported"}</span>
                          </div>
                        </div>
                      </div>

                      <Button
                        type="button"
                        variant="ghost"
                        className="self-start rounded-full border border-white/10 bg-white/5 hover:bg-white/10 sm:self-auto"
                        onClick={(event) => {
                          event.stopPropagation();
                          resetFlow();
                        }}
                      >
                        <RefreshCcw className="mr-2 h-4 w-4" />
                        Upload new file
                      </Button>
                    </div>

                    {!detectedFormat ? (
                      <div className="flex items-center gap-3 rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-sm text-amber-100">
                        <FileWarning className="h-4 w-4 shrink-0" />
                        This file type is not supported yet. Try one of the supported formats listed above.
                      </div>
                    ) : (
                      <>
                        <div className="space-y-3">
                          <div className="flex items-center justify-between gap-4">
                            <div>
                              <h3 className="text-xl font-semibold text-white">Choose output format</h3>
                              <p className="text-sm text-zinc-400">
                                Compatible options for your {fileMeta?.label} file are shown below.
                              </p>
                            </div>
                            <div className="hidden rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-zinc-400 md:block">
                              {conversionOptions.length} formats available
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {conversionOptions.map((option) => {
                              const Icon = option.icon;
                              const isSelected = selectedFormat === option.format;

                              return (
                                <button
                                  key={option.format}
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setSelectedFormat(option.format);
                                  }}
                                  className={cn(
                                    "group rounded-[24px] p-[1px] text-left outline-none transition duration-300",
                                    isSelected
                                      ? "bg-gradient-to-r from-violet-500 via-fuchsia-500 to-blue-500 shadow-[0_0_30px_rgba(99,102,241,0.35)]"
                                      : "bg-white/10 hover:bg-gradient-to-r hover:from-violet-500/50 hover:to-blue-500/50",
                                  )}
                                >
                                  <div className="h-full rounded-[23px] bg-[#161616] px-5 py-5 transition duration-300 group-hover:bg-[#191919]">
                                    <div className="flex items-start justify-between gap-4">
                                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/[0.06] text-violet-200">
                                        <Icon className="h-6 w-6" />
                                      </div>
                                      <span
                                        className={cn(
                                          "rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em]",
                                          isSelected
                                            ? "border-violet-400/40 bg-violet-500/15 text-violet-200"
                                            : "border-white/10 bg-white/[0.04] text-zinc-400",
                                        )}
                                      >
                                        {option.format}
                                      </span>
                                    </div>
                                    <div className="mt-5 space-y-2">
                                      <p className="text-lg font-semibold text-white">{option.label}</p>
                                      <p className="text-sm leading-6 text-zinc-400">{option.description}</p>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>

                        {(selectedFormat || isConverting || isComplete) && (
                          <div className="rounded-[24px] border border-white/10 bg-black/20 p-5">
                            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                              <div className="space-y-1">
                                <p className="text-sm uppercase tracking-[0.3em] text-zinc-500">Selected output</p>
                                <p className="text-xl font-semibold text-white">{selectedFormat?.toUpperCase()}</p>
                              </div>

                              {!isComplete ? (
                                <Button
                                  type="button"
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    handleConvert();
                                  }}
                                  disabled={!canConvert}
                                  className="h-12 rounded-full bg-gradient-to-r from-violet-500 to-blue-500 px-7 text-base font-semibold shadow-[0_16px_40px_rgba(79,70,229,0.35)] hover:from-violet-400 hover:to-blue-400 disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                  {isConverting ? (
                                    <>
                                      <LoaderCircle className="mr-2 h-5 w-5 animate-spin" />
                                      Converting...
                                    </>
                                  ) : (
                                    "Convert"
                                  )}
                                </Button>
                              ) : (
                                <div className="flex flex-wrap gap-3">
                                  <Button
                                    type="button"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      if (!downloadUrl || !downloadName) return;
                                      const link = document.createElement("a");
                                      link.href = downloadUrl;
                                      link.download = downloadName;
                                      link.click();
                                    }}
                                    className="h-12 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 px-6 text-base font-semibold shadow-[0_16px_40px_rgba(16,185,129,0.25)] hover:from-emerald-400 hover:to-teal-400"
                                  >
                                    <ArrowDownToLine className="mr-2 h-5 w-5" />
                                    Download
                                  </Button>
                                  <Button
                                    type="button"
                                    variant="ghost"
                                    className="h-12 rounded-full border border-white/10 bg-white/5 px-6 hover:bg-white/10"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      resetFlow();
                                    }}
                                  >
                                    <RefreshCcw className="mr-2 h-4 w-4" />
                                    Reset
                                  </Button>
                                </div>
                              )}
                            </div>

                            {(isConverting || isComplete) && (
                              <div className="mt-6 space-y-3">
                                <div className="flex items-center justify-between text-sm text-zinc-400">
                                  <span>{isComplete ? "Conversion complete" : "Processing conversion"}</span>
                                  <span>{progress}%</span>
                                </div>
                                <Progress value={progress} />
                                <p className="text-sm text-zinc-500">
                                  {isComplete
                                    ? "Your converted file is ready and has started downloading automatically."
                                    : "Simulating a realistic multi-step conversion workflow..."}
                                </p>
                              </div>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <footer className="border-t border-white/10 py-6">
        <p className="text-center text-sm text-[#888888]">© Md Saiful Islam Masud 2026. All rights reserved.</p>
      </footer>
    </div>
  );
}
