import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { FormatIcon } from "@/components/FormatIcon";
import type { FormatKey, FormatMeta } from "@/lib/formats";

interface ConversionOptionsProps {
  options: FormatMeta[];
  selected: FormatKey | null;
  onSelect: (format: FormatKey) => void;
  disabled?: boolean;
}

export function ConversionOptions({
  options,
  selected,
  onSelect,
  disabled,
}: ConversionOptionsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
      {options.map((opt) => {
        const isSelected = selected === opt.key;
        return (
          <button
            key={opt.key}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(opt.key)}
            className={cn(
              "group relative flex h-full flex-col items-start gap-3 overflow-hidden rounded-2xl border bg-card/50 p-4 text-left transition-all duration-300",
              "hover:-translate-y-0.5 hover:bg-card/80 hover:shadow-xl",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
              "disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0",
              isSelected
                ? "gradient-border border-transparent bg-card/90 glow-shadow"
                : "border-border"
            )}
          >
            <div
              aria-hidden
              className={cn(
                "pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300",
                isSelected ? "opacity-100" : "group-hover:opacity-60"
              )}
              style={{
                background:
                  "radial-gradient(400px 120px at 30% 0%, rgba(168,85,247,0.10), transparent 70%)",
              }}
            />

            <div className="relative flex w-full items-start justify-between gap-2">
              <FormatIcon format={opt.key} size="md" />
              <div
                className={cn(
                  "flex h-6 w-6 items-center justify-center rounded-full border transition-all",
                  isSelected
                    ? "border-transparent bg-gradient-to-r from-purple-500 to-blue-500 text-white shadow-lg shadow-purple-500/30"
                    : "border-border bg-transparent text-transparent"
                )}
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </div>
            </div>
            <div className="relative">
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold">{opt.label}</span>
                <span className="rounded bg-secondary px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
                  .{opt.ext}
                </span>
              </div>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                {opt.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}
