import type { ComponentType } from 'react'
import {
  Code,
  File,
  FileText,
  Film,
  Image as ImageIcon,
  Music,
  PenLine,
  Presentation,
  Sparkles,
  Table,
  Type,
} from 'lucide-react'

import { cn } from '@/lib/utils'

const ICON_MAP: Record<string, ComponentType<{ className?: string }>> = {
  'file-text': FileText,
  presentation: Presentation,
  table: Table,
  image: ImageIcon,
  type: Type,
  code: Code,
  file: File,
  music: Music,
  film: Film,
  sparkles: Sparkles,
  pen: PenLine,
}

export function FormatOptionIcon({
  iconKey,
  className,
}: {
  iconKey: string
  className?: string
}) {
  const Icon = ICON_MAP[iconKey] ?? File
  return <Icon className={cn('h-8 w-8', className)} />
}
