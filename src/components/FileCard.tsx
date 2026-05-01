import { X } from "lucide-react";
import { FormatIcon } from "@/components/FormatIcon";
import { Button } from "@/components/ui/button";
import { formatBytes } from "@/lib/utils";
import type { FormatKey } from "@/lib/formats";

interface FileCardProps {
  file: File;
  format: FormatKey;
  onReset: () => void;
}

export function FileCard({ file, format, onReset }: FileCardProps) {
  return (
    <div className="animate-fade-in flex items-center gap-4 rounded-2xl border border-border bg-card/60 p-4 backdrop-blur">
      <FormatIcon format={format} size="lg" />
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="rounded-md bg-secondary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
            {format}
          </span>
          <span className="text-xs text-muted-foreground">detected</span>
        </div>
        <p className="mt-1 truncate text-base font-semibold" title={file.name}>
          {file.name}
        </p>
        <p className="text-xs text-muted-foreground">
          {formatBytes(file.size)}
        </p>
      </div>
      <Button
        variant="ghost"
        size="icon"
        onClick={onReset}
        aria-label="Remove file"
        className="text-muted-foreground hover:text-foreground"
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
}
