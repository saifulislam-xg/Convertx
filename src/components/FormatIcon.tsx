import { cn } from '@/lib/utils'
import { FORMATS, type FormatId, type FormatCategory } from '@/lib/formats'
import {
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  Music,
  Film,
  Presentation,
  FileCode2,
  FileType2,
  type LucideIcon,
} from 'lucide-react'

const CATEGORY_GRADIENT: Record<FormatCategory, string> = {
  document: 'from-rose-500/90 to-red-600/90',
  data: 'from-emerald-500/90 to-green-600/90',
  image: 'from-fuchsia-500/90 to-pink-600/90',
  audio: 'from-amber-500/90 to-orange-600/90',
  video: 'from-sky-500/90 to-blue-600/90',
}

const ICON_BY_FORMAT: Partial<Record<FormatId, LucideIcon>> = {
  pdf: FileType2,
  docx: FileText,
  pptx: Presentation,
  xlsx: FileSpreadsheet,
  csv: FileSpreadsheet,
  txt: FileText,
  html: FileCode2,
  jpg: ImageIcon,
  png: ImageIcon,
  webp: ImageIcon,
  heic: ImageIcon,
  svg: ImageIcon,
  gif: ImageIcon,
  mp4: Film,
  mov: Film,
  avi: Film,
  mp3: Music,
  wav: Music,
  aac: Music,
  ogg: Music,
}

interface FormatIconProps {
  format: FormatId
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function FormatIcon({ format, size = 'md', className }: FormatIconProps) {
  const meta = FORMATS[format]
  const Icon = ICON_BY_FORMAT[format] ?? FileText

  const sizeClasses = {
    sm: 'h-9 w-9 text-[9px]',
    md: 'h-12 w-12 text-[10px]',
    lg: 'h-14 w-14 text-xs',
  }[size]

  const iconSize = {
    sm: 'h-4 w-4',
    md: 'h-5 w-5',
    lg: 'h-6 w-6',
  }[size]

  return (
    <div
      className={cn(
        'relative shrink-0 rounded-xl flex flex-col items-center justify-center gap-0.5 text-white shadow-lg shadow-black/40 bg-gradient-to-br',
        CATEGORY_GRADIENT[meta.category],
        sizeClasses,
        className,
      )}
      aria-hidden
    >
      <Icon className={cn(iconSize, 'opacity-95')} strokeWidth={2.2} />
      <span className="font-bold tracking-wider leading-none">
        {meta.ext.toUpperCase()}
      </span>
    </div>
  )
}
