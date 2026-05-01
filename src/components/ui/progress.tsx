import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value?: number;
  indeterminate?: boolean;
}

export const Progress = React.forwardRef<HTMLDivElement, ProgressProps>(
  ({ className, value = 0, indeterminate, ...props }, ref) => {
    const clamped = Math.max(0, Math.min(100, value));
    return (
      <div
        ref={ref}
        className={cn(
          "relative h-2 w-full overflow-hidden rounded-full bg-secondary",
          className
        )}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={indeterminate ? undefined : clamped}
        {...props}
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 transition-[width] duration-300 ease-out"
          style={{ width: indeterminate ? "40%" : `${clamped}%` }}
        />
        {indeterminate && (
          <div className="absolute inset-0">
            <div className="h-full w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </div>
        )}
      </div>
    );
  }
);
Progress.displayName = "Progress";
