import type { DetectedKind } from '@/data/formats'

const EXT_MAP: Record<string, DetectedKind> = {
  pdf: 'pdf',
  docx: 'docx',
  pptx: 'pptx',
  xlsx: 'xlsx',
  csv: 'csv',
  jpg: 'jpg',
  jpeg: 'jpg',
  png: 'png',
  webp: 'webp',
  heic: 'heic',
  heif: 'heic',
  svg: 'svg',
  mp4: 'mp4',
  mp3: 'mp3',
  wav: 'wav',
  gif: 'gif',
}

const MIME_MAP: Record<string, DetectedKind> = {
  'application/pdf': 'pdf',
  'application/x-pdf': 'pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    'docx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation':
    'pptx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-excel': 'xlsx',
  'text/csv': 'csv',
  'application/csv': 'csv',
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
  'image/heif': 'heic',
  'image/svg+xml': 'svg',
  'video/mp4': 'mp4',
  'audio/mpeg': 'mp3',
  'audio/mp3': 'mp3',
  'audio/wav': 'wav',
  'audio/x-wav': 'wav',
  'audio/wave': 'wav',
  'image/gif': 'gif',
}

function extensionOf(name: string): string {
  const i = name.lastIndexOf('.')
  if (i === -1) return ''
  return name.slice(i + 1).toLowerCase()
}

export function detectFileKind(file: File): DetectedKind {
  const mime = (file.type || '').toLowerCase().split(';')[0].trim()
  if (mime && MIME_MAP[mime]) return MIME_MAP[mime]

  const ext = extensionOf(file.name)
  if (ext && EXT_MAP[ext]) return EXT_MAP[ext]

  // octet-stream: try extension only
  if (mime === 'application/octet-stream' && ext && EXT_MAP[ext]) {
    return EXT_MAP[ext]
  }

  return 'unknown'
}
