import { cn } from '@/lib/utils'

interface ConvertProgressProps {
  progress: number
  label?: string
}

export function ConvertProgress({ progress, label }: ConvertProgressProps) {
  const clamped = Math.max(0, Math.min(100, progress))
  return (
    <div className="rounded-2xl border border-zinc-800 bg-[#16161a] p-5 animate-fade-in">
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm font-medium text-zinc-200">
          {label ?? 'Converting your file…'}
        </p>
        <p className="text-sm font-semibold gradient-text tabular-nums">
          {Math.round(clamped)}%
        </p>
      </div>
      <div className="relative h-2.5 w-full overflow-hidden rounded-full bg-zinc-800/80">
        <div
          className={cn('absolute inset-y-0 left-0 gradient-bg transition-[width] duration-200 ease-out')}
          style={{ width: `${clamped}%` }}
        />
        <div
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.18),transparent)] bg-[length:200%_100%] animate-[shimmer_1.5s_linear_infinite]"
          style={
            {
              animation: 'shimmer 1.5s linear infinite',
            } as React.CSSProperties
          }
        />
      </div>
      <style>{`@keyframes shimmer { from { background-position: -100% 0; } to { background-position: 200% 0; } }`}</style>
    </div>
  )
}
