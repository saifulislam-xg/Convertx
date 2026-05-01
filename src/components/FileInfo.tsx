import { RefreshCw } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { FormatIcon } from '@/components/FormatIcon'
import { FORMATS, type FormatId } from '@/lib/formats'
import { formatBytes } from '@/lib/utils'

interface FileInfoProps {
  file: File
  format: FormatId
  onReset: () => void
}

export function FileInfo({ file, format, onReset }: FileInfoProps) {
  const meta = FORMATS[format]
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zinc-800 bg-[#16161a] p-5 sm:flex-row sm:items-center animate-slide-up">
      <FormatIcon format={format} size="lg" />
      <div className="min-w-0 flex-1">
        <p className="truncate text-base font-semibold text-zinc-100" title={file.name}>
          {file.name}
        </p>
        <p className="mt-1 text-sm text-zinc-400">
          <span className="font-medium text-zinc-300">{meta.name}</span>
          <span className="mx-2 text-zinc-600">·</span>
          {formatBytes(file.size)}
          <span className="mx-2 text-zinc-600">·</span>
          <span className="capitalize">{meta.category}</span>
        </p>
      </div>
      <Button
        variant="outline"
        size="sm"
        onClick={onReset}
        className="self-start sm:self-auto"
      >
        <RefreshCw className="h-4 w-4" />
        New file
      </Button>
    </div>
  )
}
