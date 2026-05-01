import {
  Check,
  ChevronRight,
  Clipboard,
  CloudUpload,
  Coffee,
  Download,
  FileArchive,
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  FileType,
  Presentation,
  RefreshCw,
  Sparkles,
  XCircle,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

import { Button } from "./components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./components/ui/dialog";
import { cn } from "./lib/utils";

type DetectedFormat =
  | "PDF"
  | "DOCX"
  | "PPTX"
  | "XLSX"
  | "CSV"
  | "JPG"
  | "PNG"
  | "WEBP"
  | "HEIC"
  | "SVG"
  | "MP4"
  | "MP3"
  | "WAV"
  | "GIF";

type ConversionOption = {
  format: string;
  name: string;
  description: string;
  icon: string;
};

type UploadedFile = {
  file: File;
  detectedType: DetectedFormat;
};

type ToastState = {
  type: "success" | "error";
  message: string;
};

const SUPPORT_NUMBER = "01919142211";
const SUPPORT_EMAIL = "your email here";

const formatOptions: Record<DetectedFormat, ConversionOption[]> = {
  PDF: [
    { format: "DOCX", name: "Word", description: "Best for editable documents.", icon: "W" },
    { format: "PPTX", name: "PowerPoint", description: "Turn pages into presentation slides.", icon: "P" },
    { format: "XLSX", name: "Excel", description: "Extract tables into spreadsheets.", icon: "X" },
    { format: "JPG", name: "JPG", description: "Share pages as compact images.", icon: "J" },
    { format: "PNG", name: "PNG", description: "Crisp page images with transparency.", icon: "P" },
    { format: "TXT", name: "Text", description: "Pull readable plain text.", icon: "T" },
    { format: "HTML", name: "HTML", description: "Publish document content online.", icon: "H" },
  ],
  DOCX: [
    { format: "PDF", name: "PDF", description: "Preserve layout for sharing.", icon: "P" },
    { format: "TXT", name: "Text", description: "Extract simple plain text.", icon: "T" },
    { format: "HTML", name: "HTML", description: "Prepare content for web pages.", icon: "H" },
  ],
  PPTX: [
    { format: "PDF", name: "PDF", description: "Share slides in a fixed format.", icon: "P" },
    { format: "JPG", name: "JPG", description: "Export each slide as images.", icon: "J" },
    { format: "PNG", name: "PNG", description: "High-quality slide snapshots.", icon: "P" },
  ],
  XLSX: [
    { format: "PDF", name: "PDF", description: "Print-ready spreadsheet views.", icon: "P" },
    { format: "CSV", name: "CSV", description: "Portable table data export.", icon: "C" },
  ],
  CSV: [
    { format: "XLSX", name: "Excel", description: "Open data in spreadsheet apps.", icon: "X" },
    { format: "PDF", name: "PDF", description: "Create a readable report.", icon: "P" },
  ],
  JPG: [
    { format: "PNG", name: "PNG", description: "Lossless image sharing.", icon: "P" },
    { format: "WEBP", name: "WEBP", description: "Modern web-friendly images.", icon: "W" },
    { format: "PDF", name: "PDF", description: "Package image into a document.", icon: "P" },
    { format: "SVG", name: "SVG", description: "Mock vector trace output.", icon: "S" },
  ],
  PNG: [
    { format: "JPG", name: "JPG", description: "Smaller photo-friendly files.", icon: "J" },
    { format: "WEBP", name: "WEBP", description: "Optimized web image format.", icon: "W" },
    { format: "PDF", name: "PDF", description: "Turn artwork into a document.", icon: "P" },
    { format: "SVG", name: "SVG", description: "Mock vectorized graphic output.", icon: "S" },
  ],
  WEBP: [
    { format: "JPG", name: "JPG", description: "Compatible image sharing.", icon: "J" },
    { format: "PNG", name: "PNG", description: "Lossless image workflows.", icon: "P" },
    { format: "PDF", name: "PDF", description: "Save image as a document.", icon: "P" },
  ],
  HEIC: [
    { format: "JPG", name: "JPG", description: "Universal photo compatibility.", icon: "J" },
    { format: "PNG", name: "PNG", description: "High-quality image export.", icon: "P" },
    { format: "PDF", name: "PDF", description: "Store photo in document form.", icon: "P" },
  ],
  SVG: [
    { format: "PNG", name: "PNG", description: "Rasterize for apps and screens.", icon: "P" },
    { format: "JPG", name: "JPG", description: "Flatten vector art for sharing.", icon: "J" },
    { format: "PDF", name: "PDF", description: "Preserve artwork in a document.", icon: "P" },
  ],
  MP4: [
    { format: "MP3", name: "MP3", description: "Extract audio from video.", icon: "M" },
    { format: "GIF", name: "GIF", description: "Make a short animated preview.", icon: "G" },
    { format: "MOV", name: "MOV", description: "Apple-friendly video container.", icon: "M" },
    { format: "AVI", name: "AVI", description: "Legacy video compatibility.", icon: "A" },
  ],
  MP3: [
    { format: "WAV", name: "WAV", description: "Uncompressed audio workflow.", icon: "W" },
    { format: "AAC", name: "AAC", description: "Efficient mobile audio format.", icon: "A" },
    { format: "OGG", name: "OGG", description: "Open audio distribution.", icon: "O" },
  ],
  WAV: [
    { format: "MP3", name: "MP3", description: "Compress audio for sharing.", icon: "M" },
    { format: "AAC", name: "AAC", description: "Great quality at small sizes.", icon: "A" },
    { format: "OGG", name: "OGG", description: "Open-source audio delivery.", icon: "O" },
  ],
  GIF: [
    { format: "MP4", name: "MP4", description: "Convert animation to video.", icon: "M" },
    { format: "PNG", name: "PNG", description: "Extract frames as images.", icon: "P" },
    { format: "JPG", name: "JPG", description: "Export lightweight frames.", icon: "J" },
  ],
};

const extensionMap: Record<string, DetectedFormat> = {
  pdf: "PDF",
  docx: "DOCX",
  pptx: "PPTX",
  xlsx: "XLSX",
  csv: "CSV",
  jpg: "JPG",
  jpeg: "JPG",
  png: "PNG",
  webp: "WEBP",
  heic: "HEIC",
  heif: "HEIC",
  svg: "SVG",
  mp4: "MP4",
  mp3: "MP3",
  wav: "WAV",
  gif: "GIF",
};

const mimeMap: Record<string, DetectedFormat> = {
  "application/pdf": "PDF",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "DOCX",
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": "PPTX",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": "XLSX",
  "text/csv": "CSV",
  "image/jpeg": "JPG",
  "image/png": "PNG",
  "image/webp": "WEBP",
  "image/heic": "HEIC",
  "image/heif": "HEIC",
  "image/svg+xml": "SVG",
  "video/mp4": "MP4",
  "audio/mpeg": "MP3",
  "audio/mp3": "MP3",
  "audio/wav": "WAV",
  "audio/x-wav": "WAV",
  "image/gif": "GIF",
};

const supportedFormats = Object.keys(formatOptions).join(", ");

function detectFileType(file: File): DetectedFormat | null {
  const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
  return mimeMap[file.type] ?? extensionMap[extension] ?? null;
}

function formatFileSize(bytes: number) {
  if (bytes === 0) {
    return "0 B";
  }

  const units = ["B", "KB", "MB", "GB"];
  const unitIndex = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / 1024 ** unitIndex).toFixed(unitIndex === 0 ? 0 : 1)} ${units[unitIndex]}`;
}

function getTypeIcon(type: DetectedFormat) {
  if (["JPG", "PNG", "WEBP", "HEIC", "SVG", "GIF"].includes(type)) {
    return FileImage;
  }
  if (["MP4"].includes(type)) {
    return FileVideo;
  }
  if (["MP3", "WAV"].includes(type)) {
    return FileAudio;
  }
  if (["XLSX", "CSV"].includes(type)) {
    return FileSpreadsheet;
  }
  if (type === "PPTX") {
    return Presentation;
  }
  if (type === "PDF") {
    return FileText;
  }
  return FileArchive;
}

function createMockDownload(file: File, targetFormat: string) {
  const baseName = file.name.includes(".") ? file.name.replace(/\.[^/.]+$/, "") : file.name;
  const outputName = `${baseName || "convertx-file"}.${targetFormat.toLowerCase()}`;
  const content = [
    "ConvertX mock conversion",
    `Source file: ${file.name}`,
    `Output format: ${targetFormat}`,
    "This demo simulates conversion and creates a placeholder download.",
  ].join("\n");
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = outputName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 500);
}

function App() {
  const [uploadedFile, setUploadedFile] = useState<UploadedFile | null>(null);
  const [selectedFormat, setSelectedFormat] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [isConverting, setIsConverting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const options = useMemo(
    () => (uploadedFile ? formatOptions[uploadedFile.detectedType] : []),
    [uploadedFile],
  );

  useEffect(() => {
    if (!toast) {
      return;
    }

    const timeout = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const showToast = (nextToast: ToastState) => setToast(nextToast);

  const resetFlow = () => {
    setUploadedFile(null);
    setSelectedFormat(null);
    setProgress(0);
    setIsConverting(false);
    setIsComplete(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleFile = (file?: File) => {
    if (!file) {
      return;
    }

    const detectedType = detectFileType(file);
    if (!detectedType) {
      showToast({
        type: "error",
        message: "Unsupported file type. Try one of the listed formats.",
      });
      return;
    }

    setUploadedFile({ file, detectedType });
    setSelectedFormat(null);
    setProgress(0);
    setIsConverting(false);
    setIsComplete(false);
    showToast({ type: "success", message: `${detectedType} detected. Choose a format.` });
  };

  const handleConvert = () => {
    if (!uploadedFile || !selectedFormat || isConverting) {
      return;
    }

    setIsConverting(true);
    setIsComplete(false);
    setProgress(0);

    let currentProgress = 0;
    const interval = window.setInterval(() => {
      currentProgress = Math.min(currentProgress + Math.floor(Math.random() * 14) + 8, 100);
      setProgress(currentProgress);

      if (currentProgress >= 100) {
        window.clearInterval(interval);
        setIsConverting(false);
        setIsComplete(true);
        createMockDownload(uploadedFile.file, selectedFormat);
        showToast({ type: "success", message: "Conversion complete. Download started." });
      }
    }, 260);
  };

  const handleManualDownload = () => {
    if (!uploadedFile || !selectedFormat) {
      return;
    }

    createMockDownload(uploadedFile.file, selectedFormat);
    showToast({ type: "success", message: "Download started again." });
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0f0f0f] text-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0f0f0f]/90 backdrop-blur-xl">
        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-blue-500/30">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xl font-black tracking-tight">ConvertX</p>
              <p className="hidden text-xs text-zinc-500 sm:block">Smart file conversion studio</p>
            </div>
          </div>

          <SupportModal />
        </nav>
      </header>

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 py-10 sm:px-6 lg:px-8">
        <section className="mb-10 text-center">
          <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
            <Sparkles className="h-4 w-4 text-blue-300" />
            Instant format detection with realistic mock conversion
          </div>
          <h1 className="bg-gradient-to-r from-white via-violet-100 to-blue-200 bg-clip-text text-4xl font-black tracking-tight text-transparent sm:text-6xl">
            Convert files without the guesswork.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
            Upload a file and ConvertX will reveal only the compatible output formats, then simulate a fast conversion and automatic download.
          </p>
        </section>

        {!uploadedFile ? (
          <UploadZone
            fileInputRef={fileInputRef}
            isDragging={isDragging}
            onDragStateChange={setIsDragging}
            onFile={handleFile}
          />
        ) : (
          <section className="grid gap-6 lg:grid-cols-[0.92fr_1.5fr]">
            <FileSummary uploadedFile={uploadedFile} onReset={resetFlow} />

            <div className="glass-panel rounded-[2rem] p-5 sm:p-7">
              <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-medium uppercase tracking-[0.24em] text-blue-300">
                    Compatible conversions
                  </p>
                  <h2 className="mt-2 text-2xl font-bold">Choose an output format</h2>
                </div>
                <p className="text-sm text-zinc-400">
                  {options.length} option{options.length === 1 ? "" : "s"} available for {uploadedFile.detectedType}
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {options.map((option) => {
                  const isSelected = selectedFormat === option.format;
                  return (
                    <button
                      key={option.format}
                      type="button"
                      className={cn(
                        "gradient-border group rounded-3xl bg-[#151515] p-[1px] text-left transition duration-200 hover:-translate-y-1",
                        isSelected && "gradient-border-selected",
                      )}
                      onClick={() => {
                        setSelectedFormat(option.format);
                        setIsComplete(false);
                        setProgress(0);
                      }}
                    >
                      <span
                        className={cn(
                          "block h-full rounded-3xl border border-white/10 bg-[#151515] p-5 transition duration-200 group-hover:border-white/20",
                          isSelected && "border-transparent bg-[#17172a]",
                        )}
                      >
                        <span className="mb-6 flex items-center justify-between">
                          <span className="flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-xl font-black text-white ring-1 ring-white/10">
                            {option.icon}
                          </span>
                          {isSelected ? (
                            <span className="rounded-full bg-blue-500/15 p-2 text-blue-300">
                              <Check className="h-4 w-4" />
                            </span>
                          ) : (
                            <ChevronRight className="h-5 w-5 text-zinc-600 transition group-hover:translate-x-1 group-hover:text-blue-300" />
                          )}
                        </span>
                        <span className="text-lg font-bold">{option.name}</span>
                        <span className="mt-2 block text-sm leading-6 text-zinc-400">
                          {option.description}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {(selectedFormat || isConverting || isComplete) && (
                <div className="mt-7 rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                  {selectedFormat && (
                    <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div>
                        <p className="text-sm text-zinc-400">Selected output</p>
                        <p className="text-xl font-bold text-white">{selectedFormat}</p>
                      </div>
                      {!isComplete ? (
                        <Button
                          className="w-full sm:w-auto"
                          disabled={isConverting}
                          onClick={handleConvert}
                          size="lg"
                          variant="gradient"
                        >
                          {isConverting ? "Converting..." : "Convert"}
                        </Button>
                      ) : (
                        <div className="flex flex-col gap-3 sm:flex-row">
                          <Button onClick={handleManualDownload} size="lg" variant="gradient">
                            <Download className="h-5 w-5" />
                            Download
                          </Button>
                          <Button onClick={resetFlow} size="lg" variant="outline">
                            <RefreshCw className="h-5 w-5" />
                            New file
                          </Button>
                        </div>
                      )}
                    </div>
                  )}

                  {(isConverting || progress > 0) && (
                    <div>
                      <div className="mb-2 flex items-center justify-between text-sm text-zinc-400">
                        <span>{isComplete ? "Conversion complete" : "Processing file"}</span>
                        <span>{progress}%</span>
                      </div>
                      <div className="h-3 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-300"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <Footer />
      <Toast toast={toast} />
    </div>
  );
}

function UploadZone({
  fileInputRef,
  isDragging,
  onDragStateChange,
  onFile,
}: {
  fileInputRef: React.RefObject<HTMLInputElement | null>;
  isDragging: boolean;
  onDragStateChange: (value: boolean) => void;
  onFile: (file?: File) => void;
}) {
  return (
    <section
      className={cn(
        "glass-panel mx-auto flex w-full max-w-4xl cursor-pointer flex-col items-center rounded-[2rem] border-dashed p-8 text-center transition duration-200 sm:p-14",
        isDragging && "scale-[1.01] border-blue-400 bg-blue-500/10 shadow-blue-500/25",
      )}
      onClick={() => fileInputRef.current?.click()}
      onDragLeave={(event) => {
        event.preventDefault();
        onDragStateChange(false);
      }}
      onDragOver={(event) => {
        event.preventDefault();
        onDragStateChange(true);
      }}
      onDrop={(event) => {
        event.preventDefault();
        onDragStateChange(false);
        onFile(event.dataTransfer.files[0]);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          fileInputRef.current?.click();
        }
      }}
    >
      <input
        ref={fileInputRef}
        className="hidden"
        type="file"
        onChange={(event) => onFile(event.target.files?.[0])}
      />
      <div className="mb-6 flex h-24 w-24 items-center justify-center rounded-[2rem] bg-gradient-to-br from-violet-500/20 to-blue-500/20 ring-1 ring-white/10">
        <CloudUpload className="h-11 w-11 text-blue-200" />
      </div>
      <h2 className="text-3xl font-black tracking-tight sm:text-4xl">Upload any file to get started</h2>
      <p className="mt-4 max-w-2xl text-zinc-400">
        Drag and drop your file here, or click to browse. ConvertX will instantly detect the format and show only compatible conversions.
      </p>
      <p className="mt-8 max-w-3xl rounded-2xl border border-white/10 bg-black/20 px-5 py-4 text-sm leading-7 text-zinc-500">
        Supported formats: {supportedFormats}
      </p>
    </section>
  );
}

function FileSummary({
  uploadedFile,
  onReset,
}: {
  uploadedFile: UploadedFile;
  onReset: () => void;
}) {
  const Icon = getTypeIcon(uploadedFile.detectedType);

  return (
    <aside className="glass-panel h-fit rounded-[2rem] p-6">
      <div className="mb-6 flex items-center justify-between">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-violet-300">Detected file</p>
        <Button onClick={onReset} size="sm" variant="ghost">
          Reset
        </Button>
      </div>

      <div className="flex items-start gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-violet-500 to-blue-500 shadow-lg shadow-blue-500/30">
          <Icon className="h-8 w-8" />
        </div>
        <div className="min-w-0">
          <h2 className="truncate text-xl font-bold">{uploadedFile.file.name}</h2>
          <p className="mt-2 text-sm text-zinc-400">{formatFileSize(uploadedFile.file.size)}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-3">
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-zinc-500">Detected type</p>
          <p className="mt-1 text-2xl font-black text-white">{uploadedFile.detectedType}</p>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
          <p className="text-sm text-zinc-500">Status</p>
          <p className="mt-1 font-semibold text-blue-300">Ready to convert</p>
        </div>
      </div>
    </aside>
  );
}

function SupportModal() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="px-3 sm:px-5" variant="support">
          <span aria-hidden="true">☕</span>
          <span className="hidden sm:inline">Support Me</span>
          <span className="sm:hidden">Support</span>
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Support This Project ☕</DialogTitle>
          <DialogDescription>
            If ConvertX helped you, consider buying me a coffee!
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-4 sm:grid-cols-2">
          <PaymentCard
            background="#E2136E"
            label="Send Money"
            logo="bKash"
            number={SUPPORT_NUMBER}
          />
          <PaymentCard
            background="#F05829"
            label="Send Money"
            logo="Nagad"
            number={SUPPORT_NUMBER}
          />
        </div>

        <p className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm leading-6 text-zinc-400">
          After sending, you can email us at: <span className="text-zinc-200">{SUPPORT_EMAIL}</span>
        </p>
      </DialogContent>
    </Dialog>
  );
}

function PaymentCard({
  background,
  label,
  logo,
  number,
}: {
  background: string;
  label: string;
  logo: string;
  number: string;
}) {
  const [copied, setCopied] = useState(false);

  const copyNumber = async () => {
    await navigator.clipboard.writeText(number);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="rounded-3xl p-5 text-white shadow-xl" style={{ background }}>
      <div className="mb-8 flex items-center justify-between">
        <p className="text-2xl font-black">{logo}</p>
        <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">{label}</span>
      </div>
      <p className="text-sm text-white/75">Number</p>
      <p className="mt-1 text-xl font-bold tracking-wide">{number}</p>
      <Button
        className="mt-5 w-full bg-white text-zinc-950 hover:bg-white/90"
        onClick={copyNumber}
        type="button"
      >
        <Clipboard className="h-4 w-4" />
        {copied ? "Copied" : "Copy number"}
      </Button>
    </div>
  );
}

function Toast({ toast }: { toast: ToastState | null }) {
  if (!toast) {
    return null;
  }

  const isSuccess = toast.type === "success";
  const Icon = isSuccess ? Check : XCircle;

  return (
    <div className="fixed bottom-6 right-4 z-50 max-w-sm animate-[slideUp_180ms_ease-out] rounded-2xl border border-white/10 bg-[#181818] p-4 shadow-2xl shadow-black/50 sm:right-6">
      <div className="flex items-start gap-3">
        <span
          className={cn(
            "rounded-full p-1.5",
            isSuccess ? "bg-emerald-500/15 text-emerald-300" : "bg-red-500/15 text-red-300",
          )}
        >
          <Icon className="h-4 w-4" />
        </span>
        <p className="text-sm leading-6 text-zinc-200">{toast.message}</p>
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-6 text-center text-sm text-[#888888]">
      © Md Saiful Islam Masud 2026. All rights reserved.
    </footer>
  );
}

export default App;
