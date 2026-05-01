import { useMemo, useState } from "react";
import { ArrowRight, Download, Loader2, RotateCcw, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { FileCard } from "@/components/FileCard";
import { ConversionOptions } from "@/components/ConversionOptions";
import { FormatIcon } from "@/components/FormatIcon";
import { getConversionOptions, type FormatKey, FORMATS } from "@/lib/formats";
import {
  simulateConvert,
  triggerDownload,
  buildOutputFilename,
} from "@/lib/convert";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

type Stage = "select" | "converting" | "done";

interface ConvertPanelProps {
  file: File;
  source: FormatKey;
  onReset: () => void;
}

export function ConvertPanel({ file, source, onReset }: ConvertPanelProps) {
  const options = useMemo(() => getConversionOptions(source), [source]);
  const [target, setTarget] = useState<FormatKey | null>(null);
  const [stage, setStage] = useState<Stage>("select");
  const [progress, setProgress] = useState(0);
  const [outputBlob, setOutputBlob] = useState<Blob | null>(null);
  const [outputName, setOutputName] = useState<string>("");

  const handleConvert = async () => {
    if (!target) return;
    setStage("converting");
    setProgress(0);
    try {
      const { blob, filename } = await simulateConvert(file, target, setProgress);
      setOutputBlob(blob);
      setOutputName(filename);
      setStage("done");
      triggerDownload(blob, filename);
      toast.success("Conversion complete", {
        description: `Downloaded ${filename}`,
      });
    } catch (err) {
      console.error(err);
      toast.error("Conversion failed", {
        description: "Something went wrong. Please try again.",
      });
      setStage("select");
    }
  };

  const handleDownloadAgain = () => {
    if (outputBlob && outputName) {
      triggerDownload(outputBlob, outputName);
    }
  };

  const previewName = target ? buildOutputFilename(file.name, target) : "";

  return (
    <div className="animate-fade-in mx-auto w-full max-w-4xl space-y-6">
      <FileCard file={file} format={source} onReset={onReset} />

      {stage === "select" && (
        <div className="space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold sm:text-2xl">
                Choose a format
              </h2>
              <p className="text-sm text-muted-foreground">
                {options.length} compatible {options.length === 1 ? "format" : "formats"} for{" "}
                <span className="font-medium text-foreground">{source}</span>
              </p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full border border-border/70 bg-secondary/50 px-3 py-1 text-xs text-muted-foreground sm:inline-flex">
              <Sparkles className="h-3 w-3" />
              Smart detection
            </span>
          </div>

          <ConversionOptions
            options={options}
            selected={target}
            onSelect={setTarget}
          />

          <div
            className={cn(
              "sticky bottom-4 mt-2 flex flex-col gap-3 rounded-2xl border border-border/70 bg-card/80 p-3 backdrop-blur-xl transition-all sm:flex-row sm:items-center sm:justify-between",
              target && "glow-shadow"
            )}
          >
            <div className="flex items-center gap-3 px-1">
              <FormatIcon format={source} size="sm" />
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              {target ? (
                <FormatIcon format={target} size="sm" />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-dashed border-border text-[10px] text-muted-foreground">
                  ?
                </div>
              )}
              <div className="min-w-0">
                <p className="truncate text-sm font-medium">
                  {target ? previewName : "Select a format above"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {target
                    ? `Convert to ${FORMATS[target].label}`
                    : "Pick the format you want to download"}
                </p>
              </div>
            </div>

            <Button
              size="lg"
              onClick={handleConvert}
              disabled={!target}
              className="w-full sm:w-auto"
            >
              Convert
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {stage === "converting" && target && (
        <div className="rounded-2xl border border-border bg-card/60 p-6 backdrop-blur">
          <div className="mb-4 flex items-center gap-3">
            <FormatIcon format={source} size="md" />
            <ArrowRight className="h-5 w-5 text-muted-foreground" />
            <FormatIcon format={target} size="md" />
            <div className="ml-auto flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin" />
              Converting…
            </div>
          </div>
          <Progress value={progress} />
          <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
            <span>
              {file.name} <span className="text-foreground/60">→</span> {previewName}
            </span>
            <span className="font-mono">{progress}%</span>
          </div>
        </div>
      )}

      {stage === "done" && target && (
        <div className="rounded-2xl border border-emerald-500/30 bg-gradient-to-br from-emerald-500/10 via-card/60 to-card/60 p-6 backdrop-blur">
          <div className="flex flex-col items-center gap-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300 ring-1 ring-emerald-500/40">
              <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6 9 17l-5-5" />
              </svg>
            </div>
            <div>
              <h3 className="text-xl font-semibold">Conversion complete</h3>
              <p className="text-sm text-muted-foreground">
                Your file <span className="font-medium text-foreground">{outputName}</span> has been downloaded.
              </p>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button variant="default" size="lg" onClick={handleDownloadAgain}>
                <Download className="h-4 w-4" />
                Download again
              </Button>
              <Button variant="outline" size="lg" onClick={onReset}>
                <RotateCcw className="h-4 w-4" />
                Convert another file
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
