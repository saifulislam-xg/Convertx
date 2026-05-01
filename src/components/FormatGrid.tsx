import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FormatIcon } from '@/components/FormatIcon'
import {
  CONVERSION_OPTIONS,
  FORMATS,
  getOptionDescription,
  type FormatId,
} from '@/lib/formats'

interface FormatGridProps {
  source: FormatId
  selected: FormatId | null
  onSelect: (id: FormatId) => void
}

export function FormatGrid({ source, selected, onSelect }: FormatGridProps) {
  const options = CONVERSION_OPTIONS[source] ?? []

  if (options.length === 0) {
    return (
      <div className="rounded-2xl border border-zinc-800 bg-[#16161a] p-8 text-center text-sm text-zinc-400">
        No conversion options are available for this file type yet.
      </div>
    )
  }

  return (
    <div>
      <div className="mb-4 flex items-baseline justify-between gap-3">
        <h3 className="text-lg font-semibold text-zinc-100">Convert to</h3>
        <p className="text-sm text-zinc-500">
          {options.length} option{options.length === 1 ? '' : 's'} available
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
        {options.map((id) => {
          const meta = FORMATS[id]
          const isSelected = selected === id
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelect(id)}
              aria-pressed={isSelected}
              className={cn(
                'group relative flex items-start gap-4 rounded-2xl border p-4 text-left transition-all duration-200 cursor-pointer',
                'bg-[#16161a] hover:bg-[#1c1c22] hover:-translate-y-0.5',
                isSelected
                  ? 'border-transparent gradient-border-glow bg-gradient-to-br from-purple-500/[0.08] to-blue-500/[0.08]'
                  : 'border-zinc-800 hover:border-zinc-700',
              )}
            >
              <FormatIcon format={id} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="font-semibold text-zinc-100">{meta.name}</p>
                  <span className="rounded-md bg-zinc-800/80 px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-zinc-400">
                    .{meta.ext}
                  </span>
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
                  {getOptionDescription(source, id)}
                </p>
              </div>

              <span
                className={cn(
                  'absolute right-3 top-3 inline-flex h-6 w-6 items-center justify-center rounded-full border transition-all',
                  isSelected
                    ? 'border-transparent gradient-bg text-white scale-100 opacity-100'
                    : 'border-zinc-700 text-transparent scale-75 opacity-0',
                )}
                aria-hidden
              >
                <Check className="h-3.5 w-3.5" strokeWidth={3} />
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
