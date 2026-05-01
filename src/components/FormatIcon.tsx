import {
  FileText,
  FileSpreadsheet,
  FileType2,
  Image as ImageIcon,
  Video,
  Music,
  FileImage,
  Presentation,
  FileCode2,
  Database,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FormatKey } from "@/lib/formats";

interface IconMapEntry {
  icon: LucideIcon;
  gradient: string;
}

const ICON_MAP: Record<FormatKey, IconMapEntry> = {
  PDF:  { icon: FileType2,        gradient: "from-rose-500 to-red-600" },
  DOCX: { icon: FileText,         gradient: "from-blue-500 to-indigo-600" },
  PPTX: { icon: Presentation,     gradient: "from-orange-500 to-red-500" },
  XLSX: { icon: FileSpreadsheet,  gradient: "from-emerald-500 to-green-600" },
  CSV:  { icon: Database,         gradient: "from-teal-500 to-cyan-600" },
  TXT:  { icon: FileText,         gradient: "from-slate-500 to-slate-700" },
  HTML: { icon: FileCode2,        gradient: "from-amber-500 to-orange-600" },
  JPG:  { icon: ImageIcon,        gradient: "from-amber-400 to-pink-500" },
  PNG:  { icon: FileImage,        gradient: "from-cyan-500 to-blue-600" },
  WEBP: { icon: ImageIcon,        gradient: "from-fuchsia-500 to-purple-600" },
  HEIC: { icon: ImageIcon,        gradient: "from-zinc-400 to-zinc-600" },
  SVG:  { icon: FileCode2,        gradient: "from-yellow-400 to-orange-500" },
  MP4:  { icon: Video,            gradient: "from-violet-500 to-fuchsia-600" },
  MOV:  { icon: Video,            gradient: "from-sky-500 to-indigo-600" },
  AVI:  { icon: Video,            gradient: "from-pink-500 to-rose-600" },
  GIF:  { icon: Video,            gradient: "from-lime-500 to-green-600" },
  MP3:  { icon: Music,            gradient: "from-purple-500 to-pink-600" },
  WAV:  { icon: Music,            gradient: "from-indigo-500 to-blue-600" },
  AAC:  { icon: Music,            gradient: "from-fuchsia-500 to-pink-600" },
  OGG:  { icon: Music,            gradient: "from-emerald-500 to-teal-600" },
};

interface FormatIconProps {
  format: FormatKey;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function FormatIcon({ format, size = "md", className }: FormatIconProps) {
  const entry = ICON_MAP[format];
  const Icon = entry.icon;
  const sizeClasses = {
    sm: "h-9 w-9 rounded-lg [&_svg]:h-4 [&_svg]:w-4",
    md: "h-12 w-12 rounded-xl [&_svg]:h-6 [&_svg]:w-6",
    lg: "h-16 w-16 rounded-2xl [&_svg]:h-8 [&_svg]:w-8",
  };
  return (
    <div
      className={cn(
        "relative flex items-center justify-center bg-gradient-to-br text-white shadow-lg",
        entry.gradient,
        sizeClasses[size],
        className
      )}
    >
      <Icon strokeWidth={2.2} />
    </div>
  );
}
