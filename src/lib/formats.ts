export type FormatId =
  | 'pdf'
  | 'docx'
  | 'pptx'
  | 'xlsx'
  | 'csv'
  | 'txt'
  | 'html'
  | 'jpg'
  | 'png'
  | 'webp'
  | 'heic'
  | 'svg'
  | 'gif'
  | 'mp4'
  | 'mov'
  | 'avi'
  | 'mp3'
  | 'wav'
  | 'aac'
  | 'ogg'

export type FormatCategory = 'document' | 'image' | 'audio' | 'video' | 'data'

export interface FormatMeta {
  id: FormatId
  name: string
  ext: string
  category: FormatCategory
  description: string
  /** A short tagline for what this output is best for. */
  bestFor: string
}

export const FORMATS: Record<FormatId, FormatMeta> = {
  pdf: {
    id: 'pdf',
    name: 'PDF',
    ext: 'pdf',
    category: 'document',
    description: 'Portable Document Format',
    bestFor: 'Sharing & printing',
  },
  docx: {
    id: 'docx',
    name: 'Word',
    ext: 'docx',
    category: 'document',
    description: 'Microsoft Word document',
    bestFor: 'Editing text & layout',
  },
  pptx: {
    id: 'pptx',
    name: 'PowerPoint',
    ext: 'pptx',
    category: 'document',
    description: 'PowerPoint presentation',
    bestFor: 'Editable slide decks',
  },
  xlsx: {
    id: 'xlsx',
    name: 'Excel',
    ext: 'xlsx',
    category: 'data',
    description: 'Excel spreadsheet',
    bestFor: 'Formulas & analysis',
  },
  csv: {
    id: 'csv',
    name: 'CSV',
    ext: 'csv',
    category: 'data',
    description: 'Comma-separated values',
    bestFor: 'Universal data exchange',
  },
  txt: {
    id: 'txt',
    name: 'Text',
    ext: 'txt',
    category: 'document',
    description: 'Plain text file',
    bestFor: 'Lightweight & readable',
  },
  html: {
    id: 'html',
    name: 'HTML',
    ext: 'html',
    category: 'document',
    description: 'Web page document',
    bestFor: 'Viewing in any browser',
  },
  jpg: {
    id: 'jpg',
    name: 'JPG',
    ext: 'jpg',
    category: 'image',
    description: 'Compressed image',
    bestFor: 'Photos & small files',
  },
  png: {
    id: 'png',
    name: 'PNG',
    ext: 'png',
    category: 'image',
    description: 'Lossless image',
    bestFor: 'Transparency & sharp edges',
  },
  webp: {
    id: 'webp',
    name: 'WEBP',
    ext: 'webp',
    category: 'image',
    description: 'Modern web image',
    bestFor: 'Smaller, faster web images',
  },
  heic: {
    id: 'heic',
    name: 'HEIC',
    ext: 'heic',
    category: 'image',
    description: 'High-efficiency image',
    bestFor: 'iPhone photo format',
  },
  svg: {
    id: 'svg',
    name: 'SVG',
    ext: 'svg',
    category: 'image',
    description: 'Scalable vector graphic',
    bestFor: 'Icons & logos',
  },
  gif: {
    id: 'gif',
    name: 'GIF',
    ext: 'gif',
    category: 'image',
    description: 'Animated image',
    bestFor: 'Short looping animations',
  },
  mp4: {
    id: 'mp4',
    name: 'MP4',
    ext: 'mp4',
    category: 'video',
    description: 'MPEG-4 video',
    bestFor: 'Universal video playback',
  },
  mov: {
    id: 'mov',
    name: 'MOV',
    ext: 'mov',
    category: 'video',
    description: 'QuickTime video',
    bestFor: 'Editing on Apple devices',
  },
  avi: {
    id: 'avi',
    name: 'AVI',
    ext: 'avi',
    category: 'video',
    description: 'AVI video container',
    bestFor: 'Legacy Windows playback',
  },
  mp3: {
    id: 'mp3',
    name: 'MP3',
    ext: 'mp3',
    category: 'audio',
    description: 'Compressed audio',
    bestFor: 'Music & podcasts',
  },
  wav: {
    id: 'wav',
    name: 'WAV',
    ext: 'wav',
    category: 'audio',
    description: 'Lossless audio',
    bestFor: 'Studio-quality sound',
  },
  aac: {
    id: 'aac',
    name: 'AAC',
    ext: 'aac',
    category: 'audio',
    description: 'Advanced audio codec',
    bestFor: 'High quality at low bitrate',
  },
  ogg: {
    id: 'ogg',
    name: 'OGG',
    ext: 'ogg',
    category: 'audio',
    description: 'Open audio format',
    bestFor: 'Open-source playback',
  },
}

/**
 * Conversion options per detected source format.
 * The first entry of each array can have a contextual description override
 * via getOptionDescription if needed.
 */
export const CONVERSION_OPTIONS: Record<FormatId, FormatId[]> = {
  pdf: ['docx', 'pptx', 'xlsx', 'jpg', 'png', 'txt', 'html'],
  docx: ['pdf', 'txt', 'html'],
  pptx: ['pdf', 'jpg', 'png'],
  xlsx: ['pdf', 'csv'],
  csv: ['xlsx', 'pdf'],
  jpg: ['png', 'webp', 'pdf', 'svg'],
  png: ['jpg', 'webp', 'pdf', 'svg'],
  webp: ['jpg', 'png', 'pdf'],
  heic: ['jpg', 'png', 'pdf'],
  svg: ['png', 'jpg', 'pdf'],
  mp4: ['mp3', 'gif', 'mov', 'avi'],
  mp3: ['wav', 'aac', 'ogg'],
  wav: ['mp3', 'aac', 'ogg'],
  gif: ['mp4', 'png', 'jpg'],
  // Output-only formats (no conversion options if uploaded — fall back to nothing)
  txt: [],
  html: [],
  mov: [],
  avi: [],
  aac: [],
  ogg: [],
}

/**
 * Contextual blurb for an option, given the source format.
 * E.g. PPTX → JPG should explain that slides are exported as images.
 */
export function getOptionDescription(source: FormatId, target: FormatId): string {
  const t = FORMATS[target]
  if (source === 'pptx' && (target === 'jpg' || target === 'png')) {
    return 'Export each slide as an image'
  }
  if (source === 'pdf' && (target === 'jpg' || target === 'png')) {
    return 'Render each page as an image'
  }
  if (source === 'mp4' && target === 'mp3') return 'Extract the audio track only'
  if (source === 'mp4' && target === 'gif') return 'Convert into a looping GIF'
  if (source === 'gif' && target === 'mp4') return 'Smaller, smoother video file'
  if (source === 'csv' && target === 'xlsx') return 'Open and edit in Excel'
  if (source === 'docx' && target === 'pdf') return 'Lock formatting for sharing'
  return t.bestFor
}

/**
 * Map a file (extension + MIME) to one of our known FormatIds.
 * Returns null if the file type isn't supported.
 */
export function detectFormat(file: File): FormatId | null {
  const name = file.name.toLowerCase()
  const ext = name.includes('.') ? name.split('.').pop()!.trim() : ''
  const mime = (file.type || '').toLowerCase()

  const byExt: Record<string, FormatId> = {
    pdf: 'pdf',
    doc: 'docx',
    docx: 'docx',
    ppt: 'pptx',
    pptx: 'pptx',
    xls: 'xlsx',
    xlsx: 'xlsx',
    csv: 'csv',
    txt: 'txt',
    html: 'html',
    htm: 'html',
    jpg: 'jpg',
    jpeg: 'jpg',
    png: 'png',
    webp: 'webp',
    heic: 'heic',
    heif: 'heic',
    svg: 'svg',
    gif: 'gif',
    mp4: 'mp4',
    m4v: 'mp4',
    mov: 'mov',
    avi: 'avi',
    mp3: 'mp3',
    wav: 'wav',
    aac: 'aac',
    m4a: 'aac',
    ogg: 'ogg',
    oga: 'ogg',
  }
  if (byExt[ext]) return byExt[ext]

  if (mime === 'application/pdf') return 'pdf'
  if (mime.includes('wordprocessingml') || mime === 'application/msword') return 'docx'
  if (mime.includes('presentationml') || mime === 'application/vnd.ms-powerpoint') return 'pptx'
  if (mime.includes('spreadsheetml') || mime === 'application/vnd.ms-excel') return 'xlsx'
  if (mime === 'text/csv') return 'csv'
  if (mime === 'text/plain') return 'txt'
  if (mime === 'text/html') return 'html'
  if (mime === 'image/jpeg') return 'jpg'
  if (mime === 'image/png') return 'png'
  if (mime === 'image/webp') return 'webp'
  if (mime === 'image/heic' || mime === 'image/heif') return 'heic'
  if (mime === 'image/svg+xml') return 'svg'
  if (mime === 'image/gif') return 'gif'
  if (mime === 'video/mp4') return 'mp4'
  if (mime === 'video/quicktime') return 'mov'
  if (mime === 'video/x-msvideo') return 'avi'
  if (mime === 'audio/mpeg' || mime === 'audio/mp3') return 'mp3'
  if (mime === 'audio/wav' || mime === 'audio/x-wav') return 'wav'
  if (mime === 'audio/aac') return 'aac'
  if (mime === 'audio/ogg') return 'ogg'

  return null
}

/** All formats users can drop on the page. */
export const SUPPORTED_INPUT_FORMATS: FormatId[] = [
  'pdf',
  'docx',
  'pptx',
  'xlsx',
  'csv',
  'jpg',
  'png',
  'webp',
  'heic',
  'svg',
  'gif',
  'mp4',
  'mp3',
  'wav',
]
