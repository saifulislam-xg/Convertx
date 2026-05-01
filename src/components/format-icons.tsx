import {
  FileAudio,
  FileImage,
  FileSpreadsheet,
  FileText,
  FileVideo,
  Presentation,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

import type { DetectedKind, OutputFormat } from '@/data/formats'

const ICON_MAP: Record<DetectedKind, LucideIcon> = {
  pdf: FileText,
  docx: FileText,
  pptx: Presentation,
  xlsx: FileSpreadsheet,
  csv: FileSpreadsheet,
  jpg: FileImage,
  png: FileImage,
  webp: FileImage,
  heic: FileImage,
  svg: FileImage,
  mp4: FileVideo,
  mp3: FileAudio,
  wav: FileAudio,
  gif: FileImage,
  unknown: FileText,
}

export function kindIcon(kind: DetectedKind): LucideIcon {
  return ICON_MAP[kind] ?? FileText
}

const OUTPUT_ICONS: Partial<Record<OutputFormat, LucideIcon>> = {
  pdf: FileText,
  docx: FileText,
  pptx: Presentation,
  xlsx: FileSpreadsheet,
  csv: FileSpreadsheet,
  jpg: FileImage,
  png: FileImage,
  webp: FileImage,
  svg: FileImage,
  txt: FileText,
  html: FileText,
  mp3: FileAudio,
  wav: FileAudio,
  aac: FileAudio,
  ogg: FileAudio,
  mp4: FileVideo,
  gif: FileImage,
  mov: FileVideo,
  avi: FileVideo,
}

export function outputIcon(format: OutputFormat): LucideIcon {
  return OUTPUT_ICONS[format] ?? FileText
}
