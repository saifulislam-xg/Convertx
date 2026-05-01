export type FormatKey =
  | "PDF"
  | "DOCX"
  | "PPTX"
  | "XLSX"
  | "CSV"
  | "TXT"
  | "HTML"
  | "JPG"
  | "PNG"
  | "WEBP"
  | "HEIC"
  | "SVG"
  | "MP4"
  | "MP3"
  | "WAV"
  | "AAC"
  | "OGG"
  | "GIF"
  | "MOV"
  | "AVI";

export type FormatCategory = "document" | "image" | "audio" | "video" | "data";

export interface FormatMeta {
  key: FormatKey;
  label: string;
  ext: string;
  mime: string;
  category: FormatCategory;
  description: string;
}

export const FORMATS: Record<FormatKey, FormatMeta> = {
  PDF:  { key: "PDF",  label: "PDF",  ext: "pdf",  mime: "application/pdf",                                                                category: "document", description: "Universal print-ready document format" },
  DOCX: { key: "DOCX", label: "Word", ext: "docx", mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",        category: "document", description: "Editable Microsoft Word document" },
  PPTX: { key: "PPTX", label: "PowerPoint", ext: "pptx", mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation", category: "document", description: "Editable slide presentation" },
  XLSX: { key: "XLSX", label: "Excel", ext: "xlsx", mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",              category: "document", description: "Editable spreadsheet with formulas" },
  CSV:  { key: "CSV",  label: "CSV",  ext: "csv",  mime: "text/csv",                                                                       category: "data",     description: "Plain-text tabular data, opens anywhere" },
  TXT:  { key: "TXT",  label: "TXT",  ext: "txt",  mime: "text/plain",                                                                     category: "document", description: "Plain text, lightweight and portable" },
  HTML: { key: "HTML", label: "HTML", ext: "html", mime: "text/html",                                                                      category: "document", description: "Web-ready styled markup" },

  JPG:  { key: "JPG",  label: "JPG",  ext: "jpg",  mime: "image/jpeg",                                                                     category: "image",    description: "Best for photos, small file size" },
  PNG:  { key: "PNG",  label: "PNG",  ext: "png",  mime: "image/png",                                                                      category: "image",    description: "Lossless with transparency support" },
  WEBP: { key: "WEBP", label: "WEBP", ext: "webp", mime: "image/webp",                                                                     category: "image",    description: "Modern web-optimized image format" },
  HEIC: { key: "HEIC", label: "HEIC", ext: "heic", mime: "image/heic",                                                                     category: "image",    description: "Apple high-efficiency photo format" },
  SVG:  { key: "SVG",  label: "SVG",  ext: "svg",  mime: "image/svg+xml",                                                                  category: "image",    description: "Scalable vector graphics for the web" },

  MP4:  { key: "MP4",  label: "MP4",  ext: "mp4",  mime: "video/mp4",                                                                      category: "video",    description: "Universal video format, plays everywhere" },
  MOV:  { key: "MOV",  label: "MOV",  ext: "mov",  mime: "video/quicktime",                                                                category: "video",    description: "Apple QuickTime video container" },
  AVI:  { key: "AVI",  label: "AVI",  ext: "avi",  mime: "video/x-msvideo",                                                                category: "video",    description: "Classic Windows video container" },
  GIF:  { key: "GIF",  label: "GIF",  ext: "gif",  mime: "image/gif",                                                                      category: "image",    description: "Looping animated image, web-friendly" },

  MP3:  { key: "MP3",  label: "MP3",  ext: "mp3",  mime: "audio/mpeg",                                                                     category: "audio",    description: "Compact audio, plays on any device" },
  WAV:  { key: "WAV",  label: "WAV",  ext: "wav",  mime: "audio/wav",                                                                      category: "audio",    description: "Lossless studio-grade audio" },
  AAC:  { key: "AAC",  label: "AAC",  ext: "aac",  mime: "audio/aac",                                                                      category: "audio",    description: "High-quality compressed audio" },
  OGG:  { key: "OGG",  label: "OGG",  ext: "ogg",  mime: "audio/ogg",                                                                      category: "audio",    description: "Open-source compressed audio" },
};

export const CONVERSIONS: Record<FormatKey, FormatKey[]> = {
  PDF:  ["DOCX", "PPTX", "XLSX", "JPG", "PNG", "TXT", "HTML"],
  DOCX: ["PDF", "TXT", "HTML"],
  PPTX: ["PDF", "JPG", "PNG"],
  XLSX: ["PDF", "CSV"],
  CSV:  ["XLSX", "PDF"],
  JPG:  ["PNG", "WEBP", "PDF", "SVG"],
  PNG:  ["JPG", "WEBP", "PDF", "SVG"],
  WEBP: ["JPG", "PNG", "PDF"],
  HEIC: ["JPG", "PNG", "PDF"],
  SVG:  ["PNG", "JPG", "PDF"],
  MP4:  ["MP3", "GIF", "MOV", "AVI"],
  MP3:  ["WAV", "AAC", "OGG"],
  WAV:  ["MP3", "AAC", "OGG"],
  GIF:  ["MP4", "PNG", "JPG"],
  TXT:  [],
  HTML: [],
  MOV:  [],
  AVI:  [],
  AAC:  [],
  OGG:  [],
};

const EXT_MAP: Record<string, FormatKey> = {
  pdf: "PDF",
  doc: "DOCX",
  docx: "DOCX",
  ppt: "PPTX",
  pptx: "PPTX",
  xls: "XLSX",
  xlsx: "XLSX",
  csv: "CSV",
  txt: "TXT",
  htm: "HTML",
  html: "HTML",
  jpg: "JPG",
  jpeg: "JPG",
  png: "PNG",
  webp: "WEBP",
  heic: "HEIC",
  heif: "HEIC",
  svg: "SVG",
  mp4: "MP4",
  m4v: "MP4",
  mov: "MOV",
  avi: "AVI",
  gif: "GIF",
  mp3: "MP3",
  wav: "WAV",
  aac: "AAC",
  m4a: "AAC",
  ogg: "OGG",
  oga: "OGG",
};

export function detectFormat(file: File): FormatKey | null {
  const name = file.name.toLowerCase();
  const dot = name.lastIndexOf(".");
  if (dot >= 0) {
    const ext = name.slice(dot + 1);
    if (EXT_MAP[ext]) return EXT_MAP[ext];
  }
  const mime = file.type.toLowerCase();
  if (mime === "application/pdf") return "PDF";
  if (mime.startsWith("image/")) {
    const sub = mime.split("/")[1];
    const guess = EXT_MAP[sub];
    if (guess) return guess;
  }
  if (mime.startsWith("audio/")) {
    if (mime.includes("mpeg")) return "MP3";
    if (mime.includes("wav")) return "WAV";
    if (mime.includes("aac")) return "AAC";
    if (mime.includes("ogg")) return "OGG";
  }
  if (mime.startsWith("video/")) {
    if (mime.includes("mp4")) return "MP4";
    if (mime.includes("quicktime")) return "MOV";
    if (mime.includes("msvideo")) return "AVI";
  }
  return null;
}

export function getConversionOptions(key: FormatKey): FormatMeta[] {
  return CONVERSIONS[key].map((k) => FORMATS[k]);
}

export const SUPPORTED_INPUTS: FormatKey[] = (Object.keys(CONVERSIONS) as FormatKey[]).filter(
  (k) => CONVERSIONS[k].length > 0
);
