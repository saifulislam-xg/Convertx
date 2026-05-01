import { useCallback, useRef, useState, type DragEvent } from 'react'
import { UploadCloud } from 'lucide-react'
import { cn } from '@/lib/utils'
import { SUPPORTED_INPUT_FORMATS, FORMATS } from '@/lib/formats'

interface DropZoneProps {
  onFile: (file: File) => void
}

export function DropZone({ onFile }: DropZoneProps) {
  const [dragOver, setDragOver] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const handleFiles = useCallback(
    (files: FileList | null) => {
      if (!files || files.length === 0) return
      onFile(files[0])
    },
    [onFile],
  )

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (!dragOver) setDragOver(true)
  }

  const onDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    if (e.currentTarget.contains(e.relatedTarget as Node)) return
    setDragOver(false)
  }

  return (
    <div className="w-full animate-fade-in">
      <div
        role="button"
        tabIndex={0}
        aria-label="Upload a file"
        onClick={() => inputRef.current?.click()}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            inputRef.current?.click()
          }
        }}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        className={cn(
          'group relative flex flex-col items-center justify-center text-center cursor-pointer',
          'rounded-3xl border-2 border-dashed transition-all duration-300',
          'px-6 py-16 sm:py-24 md:py-28',
          'bg-[radial-gradient(circle_at_top,rgba(168,85,247,0.10),transparent_60%),radial-gradient(circle_at_bottom,rgba(59,130,246,0.10),transparent_60%)]',
          dragOver
            ? 'border-purple-400 bg-purple-500/10 scale-[1.01] gradient-border-glow'
            : 'border-zinc-700 hover:border-purple-500/70 hover:bg-zinc-900/30',
        )}
      >
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div
          className={cn(
            'mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 shadow-xl shadow-purple-500/30 transition-transform duration-300',
            dragOver ? 'scale-110' : 'group-hover:scale-105',
          )}
        >
          <UploadCloud className="h-10 w-10 text-white" strokeWidth={2} />
        </div>

        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-zinc-100">
          {dragOver ? 'Drop to upload' : 'Upload any file to get started'}
        </h2>
        <p className="mt-3 max-w-md text-sm sm:text-base text-zinc-400">
          Drag &amp; drop a file here, or{' '}
          <span className="gradient-text font-semibold">click to browse</span>.
          We&rsquo;ll detect the type and show conversion options.
        </p>

        <div className="mt-10 w-full max-w-3xl">
          <p className="text-xs uppercase tracking-[0.2em] text-zinc-500 mb-3">
            Supported formats
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {SUPPORTED_INPUT_FORMATS.map((id) => (
              <span
                key={id}
                className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1 text-xs font-medium text-zinc-300"
              >
                {FORMATS[id].ext.toUpperCase()}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
