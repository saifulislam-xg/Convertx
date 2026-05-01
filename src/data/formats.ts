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

export type OutputFormat =
  | 'docx'
  | 'pptx'
  | 'xlsx'
  | 'jpg'
  | 'png'
  | 'txt'
  | 'html'
  | 'pdf'
  | 'csv'
  | 'webp'
  | 'svg'
  | 'mp3'
  | 'gif'
  | 'mov'
  | 'avi'
  | 'wav'
  | 'aac'
  | 'ogg'
  | 'mp4'

export interface FormatOption {
  id: OutputFormat
  label: string
  extension: string
  description: string
}

/** User-facing labels for detected input types */
export const DETECTED_LABELS: Record<DetectedKind, string> = {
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
  unknown: 'Unknown',
}

const FORMAT_META: Record<OutputFormat, Omit<FormatOption, 'id'>> = {
  docx: {
    label: 'Word (DOCX)',
    extension: '.docx',
    description: 'Editable documents and reports',
  },
  pptx: {
    label: 'PowerPoint (PPTX)',
    extension: '.pptx',
    description: 'Slide decks and presentations',
  },
  xlsx: {
    label: 'Excel (XLSX)',
    extension: '.xlsx',
    description: 'Spreadsheets and data tables',
  },
  jpg: {
    label: 'JPG',
    extension: '.jpg',
    description: 'Photos and web-friendly images',
  },
  png: {
    label: 'PNG',
    extension: '.png',
    description: 'Lossless images with transparency',
  },
  txt: {
    label: 'TXT',
    extension: '.txt',
    description: 'Plain text for notes and scripts',
  },
  html: {
    label: 'HTML',
    extension: '.html',
    description: 'Web pages and markup export',
  },
  pdf: {
    label: 'PDF',
    extension: '.pdf',
    description: 'Print-ready, fixed-layout documents',
  },
  csv: {
    label: 'CSV',
    extension: '.csv',
    description: 'Comma-separated data for tools',
  },
  webp: {
    label: 'WebP',
    extension: '.webp',
    description: 'Modern compressed images for the web',
  },
  svg: {
    label: 'SVG',
    extension: '.svg',
    description: 'Scalable vector graphics',
  },
  mp3: {
    label: 'MP3',
    extension: '.mp3',
    description: 'Compressed audio for playback',
  },
  gif: {
    label: 'GIF',
    extension: '.gif',
    description: 'Short animations and memes',
  },
  mov: {
    label: 'MOV',
    extension: '.mov',
    description: 'Apple-friendly video container',
  },
  avi: {
    label: 'AVI',
    extension: '.avi',
    description: 'Classic Windows video format',
  },
  wav: {
    label: 'WAV',
    extension: '.wav',
    description: 'Uncompressed high-quality audio',
  },
  aac: {
    label: 'AAC',
    extension: '.aac',
    description: 'Efficient audio for streaming',
  },
  ogg: {
    label: 'OGG',
    extension: '.ogg',
    description: 'Open audio for games and web',
  },
  mp4: {
    label: 'MP4',
    extension: '.mp4',
    description: 'Universal video for devices',
  },
}

function opt(id: OutputFormat): FormatOption {
  const m = FORMAT_META[id]
  return { id, ...m }
}

/** Conversion targets per detected input kind */
export const OPTIONS_BY_KIND: Record<
  Exclude<DetectedKind, 'unknown'>,
  FormatOption[]
> = {
  pdf: [
    opt('docx'),
    opt('pptx'),
    opt('xlsx'),
    opt('jpg'),
    opt('png'),
    opt('txt'),
    opt('html'),
  ],
  docx: [opt('pdf'), opt('txt'), opt('html')],
  pptx: [opt('pdf'), opt('jpg'), opt('png')],
  xlsx: [opt('pdf'), opt('csv')],
  csv: [opt('xlsx'), opt('pdf')],
  jpg: [opt('png'), opt('webp'), opt('pdf'), opt('svg')],
  png: [opt('jpg'), opt('webp'), opt('pdf'), opt('svg')],
  webp: [opt('jpg'), opt('png'), opt('pdf')],
  heic: [opt('jpg'), opt('png'), opt('pdf')],
  svg: [opt('png'), opt('jpg'), opt('pdf')],
  mp4: [opt('mp3'), opt('gif'), opt('mov'), opt('avi')],
  mp3: [opt('wav'), opt('aac'), opt('ogg')],
  wav: [opt('mp3'), opt('aac'), opt('ogg')],
  gif: [opt('mp4'), opt('png'), opt('jpg')],
}
