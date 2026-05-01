import { useCallback, useRef, useState } from "react";
import { UploadCloud, FileUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { SUPPORTED_INPUTS } from "@/lib/formats";

interface DropZoneProps {
  onFile: (file: File) => void;
}

export function DropZone({ onFile }: DropZoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return;
      onFile(files[0]);
    },
    [onFile]
  );

  return (
    <div className="animate-fade-in mx-auto w-full max-w-3xl">
      <div className="mb-8 text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/70 bg-secondary/40 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          Convert any file in seconds — no signup required
        </div>
        <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Convert any file <span className="gradient-text">to any format</span>
        </h1>
        <p className="mt-3 text-balance text-base text-muted-foreground sm:text-lg">
          Upload a file and we'll show you all the formats it can convert to.
        </p>
      </div>

      <label
        htmlFor="convertx-file-input"
        onDragEnter={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(true);
        }}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(false);
        }}
        onDrop={(e) => {
          e.preventDefault();
          e.stopPropagation();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        className={cn(
          "group relative flex cursor-pointer flex-col items-center justify-center gap-5 overflow-hidden rounded-3xl border-2 border-dashed border-border bg-card/40 px-6 py-16 text-center transition-all hover:border-primary/60 hover:bg-card/70 sm:py-20",
          isDragging &&
            "border-transparent bg-card/80 glow-shadow scale-[1.01]"
        )}
      >
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300",
            isDragging ? "opacity-100" : "group-hover:opacity-60"
          )}
          style={{
            background:
              "radial-gradient(600px 200px at 50% 50%, rgba(168,85,247,0.18), transparent 70%), radial-gradient(500px 180px at 50% 80%, rgba(59,130,246,0.18), transparent 70%)",
          }}
        />

        <div
          className={cn(
            "relative flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 ring-1 ring-inset ring-border transition-transform",
            isDragging && "scale-110"
          )}
        >
          {isDragging ? (
            <FileUp className="h-9 w-9 text-primary" strokeWidth={2.2} />
          ) : (
            <UploadCloud className="h-9 w-9 text-primary" strokeWidth={2.2} />
          )}
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-purple-500/0 via-blue-500/0 to-purple-500/0 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
        </div>

        <div className="relative space-y-1">
          <h2 className="text-xl font-semibold sm:text-2xl">
            Upload any file to get started
          </h2>
          <p className="text-sm text-muted-foreground sm:text-base">
            Drag &amp; drop your file here, or{" "}
            <span className="text-primary underline-offset-4 group-hover:underline">
              browse
            </span>
          </p>
        </div>

        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            inputRef.current?.click();
          }}
          className="relative inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition-transform hover:brightness-110 active:scale-[0.98]"
        >
          <UploadCloud className="h-4 w-4" />
          Choose a file
        </button>

        <input
          id="convertx-file-input"
          ref={inputRef}
          type="file"
          className="sr-only"
          onChange={(e) => handleFiles(e.target.files)}
        />
      </label>

      <div className="mt-6">
        <p className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Supported formats
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {SUPPORTED_INPUTS.map((f) => (
            <span
              key={f}
              className="rounded-md border border-border bg-secondary/50 px-2.5 py-1 text-[11px] font-medium tracking-wide text-muted-foreground"
            >
              {f}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
