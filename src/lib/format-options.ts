export type DetectedKind =
  | 'pdf'
  | 'docx'
  | 'pptx'
  | 'xlsx'
  | 'csv'
  | 'jpg'
  | 'png'
  | 'webp'
  | 'heic'
  | 'svg'
  | 'mp4'
  | 'mp3'
  | 'wav'
  | 'gif'
  | 'unknown'

export type OutputFormat = string

export interface ConversionOption {
  id: OutputFormat
  label: string
  description: string
  /** Lucide-ish icon key for simple mapping in UI */
  icon: string
}

const MIME_MAP: Record<string, DetectedKind> = {
  'application/pdf': 'pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
    'docx',
  'application/msword': 'docx',
  'application/vnd.openxmlformats-officedocument.presentationml.presentation':
    'pptx',
  'application/vnd.ms-powerpoint': 'pptx',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
  'application/vnd.ms-excel': 'xlsx',
  'text/csv': 'csv',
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
  'audio/wave': 'wav',
  'audio/x-wav': 'wav',
  'image/gif': 'gif',
}

const EXT_MAP: Record<string, DetectedKind> = {
  pdf: 'pdf',
  docx: 'docx',
  doc: 'docx',
  pptx: 'pptx',
  ppt: 'pptx',
  xlsx: 'xlsx',
  xls: 'xlsx',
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

export function detectFileKind(file: File): DetectedKind {
  const mime = file.type.toLowerCase()
  if (mime && MIME_MAP[mime]) return MIME_MAP[mime]
  const dot = file.name.lastIndexOf('.')
  if (dot === -1) return 'unknown'
  const ext = file.name.slice(dot + 1).toLowerCase()
  return EXT_MAP[ext] ?? 'unknown'
}

export function getDisplayTypeName(kind: DetectedKind): string {
  const names: Record<DetectedKind, string> = {
    pdf: 'PDF Document',
    docx: 'Word Document',
    pptx: 'PowerPoint',
    xlsx: 'Excel Spreadsheet',
    csv: 'CSV',
    jpg: 'JPEG Image',
    png: 'PNG Image',
    webp: 'WebP Image',
    heic: 'HEIC Image',
    svg: 'SVG Vector',
    mp4: 'MP4 Video',
    mp3: 'MP3 Audio',
    wav: 'WAV Audio',
    gif: 'GIF',
    unknown: 'Unknown type',
  }
  return names[kind]
}

const OPTIONS: Record<DetectedKind, ConversionOption[]> = {
  pdf: [
    {
      id: 'docx',
      label: 'Word (DOCX)',
      description: 'Editable text and layouts for reports',
      icon: 'file-text',
    },
    {
      id: 'pptx',
      label: 'PowerPoint (PPTX)',
      description: 'Slide decks from static pages',
      icon: 'presentation',
    },
    {
      id: 'xlsx',
      label: 'Excel (XLSX)',
      description: 'Tables and data extraction',
      icon: 'table',
    },
    { id: 'jpg', label: 'JPG', description: 'Compressed photos and previews', icon: 'image' },
    { id: 'png', label: 'PNG', description: 'Lossless screenshots and graphics', icon: 'image' },
    { id: 'txt', label: 'TXT', description: 'Plain text for quick reading', icon: 'type' },
    { id: 'html', label: 'HTML', description: 'Web-ready markup for sharing', icon: 'code' },
  ],
  docx: [
    { id: 'pdf', label: 'PDF', description: 'Fixed layout for printing and sharing', icon: 'file' },
    { id: 'txt', label: 'TXT', description: 'Strip formatting for plain text', icon: 'type' },
    { id: 'html', label: 'HTML', description: 'Publish or embed in the browser', icon: 'code' },
  ],
  pptx: [
    { id: 'pdf', label: 'PDF', description: 'Handouts and archival slides', icon: 'file' },
    { id: 'jpg', label: 'JPG', description: 'Slides as compressed images', icon: 'image' },
    { id: 'png', label: 'PNG', description: 'Crisp slide images with transparency', icon: 'image' },
  ],
  xlsx: [
    { id: 'pdf', label: 'PDF', description: 'Print-ready tables and charts', icon: 'file' },
    { id: 'csv', label: 'CSV', description: 'Lightweight data interchange', icon: 'table' },
  ],
  csv: [
    { id: 'xlsx', label: 'XLSX', description: 'Rich spreadsheets with sheets', icon: 'table' },
    { id: 'pdf', label: 'PDF', description: 'Shareable tabular snapshots', icon: 'file' },
  ],
  jpg: [
    { id: 'png', label: 'PNG', description: 'Transparency and lossless detail', icon: 'image' },
    { id: 'webp', label: 'WEBP', description: 'Modern web-optimized images', icon: 'image' },
    { id: 'pdf', label: 'PDF', description: 'Single-page documents from photos', icon: 'file' },
    { id: 'svg', label: 'SVG', description: 'Vector trace for scalable graphics', icon: 'pen' },
  ],
  png: [
    { id: 'jpg', label: 'JPG', description: 'Smaller files for photos', icon: 'image' },
    { id: 'webp', label: 'WEBP', description: 'Efficient delivery on the web', icon: 'image' },
    { id: 'pdf', label: 'PDF', description: 'Pack images into a document', icon: 'file' },
    { id: 'svg', label: 'SVG', description: 'Vector paths from raster art', icon: 'pen' },
  ],
  webp: [
    { id: 'jpg', label: 'JPG', description: 'Universal photo compatibility', icon: 'image' },
    { id: 'png', label: 'PNG', description: 'Lossless when you need quality', icon: 'image' },
    { id: 'pdf', label: 'PDF', description: 'Combine or print images easily', icon: 'file' },
  ],
  heic: [
    { id: 'jpg', label: 'JPG', description: 'Share phone photos everywhere', icon: 'image' },
    { id: 'png', label: 'PNG', description: 'High quality stills from HEIC', icon: 'image' },
    { id: 'pdf', label: 'PDF', description: 'Album-style pages from shots', icon: 'file' },
  ],
  svg: [
    { id: 'png', label: 'PNG', description: 'Raster previews of vector art', icon: 'image' },
    { id: 'jpg', label: 'JPG', description: 'Compact previews for the web', icon: 'image' },
    { id: 'pdf', label: 'PDF', description: 'Print-ready vector documents', icon: 'file' },
  ],
  mp4: [
    { id: 'mp3', label: 'MP3', description: 'Audio-only podcasts and music', icon: 'music' },
    { id: 'gif', label: 'GIF', description: 'Short looping clips for social', icon: 'sparkles' },
    { id: 'mov', label: 'MOV', description: 'Apple-friendly editing format', icon: 'film' },
    { id: 'avi', label: 'AVI', description: 'Legacy container compatibility', icon: 'film' },
  ],
  mp3: [
    { id: 'wav', label: 'WAV', description: 'Uncompressed editing masters', icon: 'music' },
    { id: 'aac', label: 'AAC', description: 'Efficient streaming audio', icon: 'music' },
    { id: 'ogg', label: 'OGG', description: 'Open web and game pipelines', icon: 'music' },
  ],
  wav: [
    { id: 'mp3', label: 'MP3', description: 'Smaller files for distribution', icon: 'music' },
    { id: 'aac', label: 'AAC', description: 'Balanced quality and size', icon: 'music' },
    { id: 'ogg', label: 'OGG', description: 'Royalty-free encoding option', icon: 'music' },
  ],
  gif: [
    { id: 'mp4', label: 'MP4', description: 'Better compression than GIF', icon: 'film' },
    { id: 'png', label: 'PNG', description: 'First-frame or static export', icon: 'image' },
    { id: 'jpg', label: 'JPG', description: 'Lightweight still from animation', icon: 'image' },
  ],
  unknown: [],
}

export function getConversionOptions(kind: DetectedKind): ConversionOption[] {
  return OPTIONS[kind] ?? []
}
